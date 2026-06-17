const Contact = require('../models/Contact');
const { validationResult } = require('express-validator');
const nodemailer = require('nodemailer');

// Email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send notification email to you
const sendNotificationEmail = async ({ name, email, subject, message }) => {
  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    subject: `📬 New Message: ${subject || 'Portfolio Inquiry'} — from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #05080f; color: #e8edf8; padding: 32px; border-radius: 12px; border: 1px solid #1a2236;">
        <h2 style="color: #c8f04e; margin-bottom: 8px;">📬 New Portfolio Message</h2>
        <p style="color: #8899b4; margin-bottom: 24px; font-size: 14px;">Someone reached out via your portfolio contact form.</p>

        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236; color: #8899b4; font-size: 13px; width: 100px;">Name</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236; color: #e8edf8; font-weight: bold;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236; color: #8899b4; font-size: 13px;">Email</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236;">
              <a href="mailto:${email}" style="color: #c8f04e; text-decoration: none;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236; color: #8899b4; font-size: 13px;">Subject</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #1a2236; color: #e8edf8;">${subject || 'Portfolio Inquiry'}</td>
          </tr>
          <tr>
            <td style="padding: 12px 16px 12px 0; color: #8899b4; font-size: 13px; vertical-align: top;">Message</td>
            <td style="padding: 12px 0; color: #e8edf8; line-height: 1.7;">${message.replace(/\n/g, '<br/>')}</td>
          </tr>
        </table>

        <div style="margin-top: 28px;">
          <a href="mailto:${email}?subject=Re: ${subject || 'Your Portfolio Inquiry'}"
             style="display: inline-block; background: #c8f04e; color: #05080f; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px;">
            Reply to ${name} →
          </a>
        </div>

        <p style="margin-top: 24px; font-size: 12px; color: #445566;">
          Sent from your portfolio at anujpaldev@gmail.com
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

// Also send an auto-reply to the person who contacted you
const sendAutoReply = async ({ name, email }) => {
  const mailOptions = {
    from: `"Anuj Pal" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out, ${name}! 🚀`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #05080f; color: #e8edf8; padding: 32px; border-radius: 12px; border: 1px solid #1a2236;">
        <h2 style="color: #c8f04e;">Hey ${name}! 👋</h2>
        <p style="color: #8899b4; line-height: 1.7; margin-bottom: 16px;">
          Thanks for reaching out through my portfolio. I've received your message and will get back to you within <strong style="color: #e8edf8;">24 hours</strong>.
        </p>
        <p style="color: #8899b4; line-height: 1.7; margin-bottom: 24px;">
          In the meantime, feel free to check out my GitHub or connect with me on LinkedIn.
        </p>
        <div style="display: flex; gap: 12px;">
          <a href="https://github.com/Anujpal-dev" style="display: inline-block; background: #1a2236; color: #e8edf8; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-size: 14px; margin-right: 10px;">GitHub</a>
          <a href="https://linkedin.com/in/anujpal1" style="display: inline-block; background: #c8f04e; color: #05080f; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: bold;">LinkedIn</a>
        </div>
        <p style="margin-top: 28px; color: #445566; font-size: 13px;">
          — Anuj Pal · MERN Stack Developer
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

// POST /api/contact
const submitContact = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ success: false, errors: errors.array() });
  }

  try {
    const { name, email, subject, message } = req.body;

    // 1. Save to MongoDB
    const contact = await Contact.create({
      name,
      email,
      subject: subject || 'Portfolio Inquiry',
      message,
      ip: req.ip,
    });

    // 2. Send email to you
    await sendNotificationEmail({ name, email, subject, message });

    // 3. Send auto-reply to sender
    await sendAutoReply({ name, email });

    res.status(201).json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you soon.",
      data: { id: contact._id, createdAt: contact.createdAt },
    });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ success: false, message: 'Failed to send message. Try again.' });
  }
};

// GET /api/contact
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch messages.' });
  }
};

module.exports = { submitContact, getContacts };