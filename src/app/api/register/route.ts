import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';


export async function POST(req: NextRequest) {
  try {
    const { name, email, password, phone, address, division, district, thana } = await req.json();

    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { message: 'Please provide all required fields.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const { normalizePhoneNumber } = await import('@/lib/utils');
    const normalizedEmail = email.toLowerCase().trim();
    const normalizedPhone = normalizePhoneNumber(phone) || phone;

    const rawRootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || '')
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./i, '')
      .split('/')[0]
      .trim();
    const guestDomain = (
      process.env.NEXT_PUBLIC_GUEST_EMAIL_DOMAIN ||
      (rawRootDomain ? `guest.${rawRootDomain}` : 'guest.local')
    ).trim();

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        ...(normalizedPhone ? [{ phone: normalizedPhone }] : [])
      ]
    });

    if (existingUser) {
      const existingEmailLower = (existingUser.email || '').toLowerCase();
      const isGuestAccount =
        !existingEmailLower ||
        existingEmailLower.endsWith(`@${guestDomain}`) ||
        existingEmailLower.endsWith('@store.com') ||
        existingEmailLower.endsWith('@guest.com') ||
        existingEmailLower.endsWith('@guest.local');

      if (normalizedPhone && existingUser.phone === normalizedPhone && isGuestAccount && existingEmailLower !== normalizedEmail) {
        const emailConflict = await User.findOne({ email: normalizedEmail, _id: { $ne: existingUser._id } });
        if (!emailConflict) {
          existingUser.name = name;
          existingUser.email = normalizedEmail;
          existingUser.password = password;
          if (!existingUser.addresses || existingUser.addresses.length === 0) {
            existingUser.addresses = [{
              street: address,
              division: division,
              state: district,
              city: thana,
              country: 'Bangladesh',
              isDefault: true
            }];
          }
          await existingUser.save();
          return NextResponse.json(
            { message: 'User registered successfully!', userId: existingUser._id },
            { status: 201 }
          );
        }
      }

      return NextResponse.json(
        { message: 'User already exists with this email or mobile number.' },
        { status: 409 }
      );
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      phone: normalizedPhone,
      addresses: [{

        street: address,
        division: division,
        state: district,
        city: thana,
        country: 'Bangladesh',
        isDefault: true
      }],
      role: 'user',
    });

    return NextResponse.json(
      { message: 'User registered successfully!', userId: user._id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error during registration:', error);
    return NextResponse.json(
      { message: 'Failed to register user.' },
      { status: 500 }
    );
  }
}

