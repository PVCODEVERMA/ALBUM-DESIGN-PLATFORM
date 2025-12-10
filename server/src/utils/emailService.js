
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Test email configuration
transporter.verify((error, success) => {
  if (error) {
    console.error(' Email configuration error:', error);
  } else {
    console.log(' Email server is ready to send messages');
  }
});

// Send email function
export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const mailOptions = {
      from: `"PicEra Album Design" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, '') // Convert HTML to text if no text provided
    };

    const info = await transporter.sendMail(mailOptions);
    
    console.log(' Email sent:', {
      to,
      subject,
      messageId: info.messageId
    });

    return info;
  } catch (error) {
    console.error(' Email send error:', error);
    throw new Error('Failed to send email');
  }
};

// Email templates
export const emailTemplates = {
  // Welcome email
  welcome: (user) => ({
    subject: 'Welcome to PicEra Album Design! 🎉',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; color: white;">
          <h1 style="margin: 0;">Welcome to PicEra! 🎉</h1>
          <p style="font-size: 18px; opacity: 0.9;">Start creating beautiful albums</p>
        </div>
        
        <div style="padding: 30px; background: #f9fafb;">
          <h2>Hello ${user.name},</h2>
          <p>Thank you for joining PicEra Album Design Platform. We're excited to have you on board!</p>
          
          <div style="margin: 30px 0;">
            <h3>Get Started:</h3>
            <ol>
              <li>Create your first album</li>
              <li>Upload your photos</li>
              <li>Choose a template or design manually</li>
              <li>Share with clients for feedback</li>
            </ol>
          </div>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${process.env.FRONTEND_URL}/create-album" 
               style="display: inline-block; padding: 15px 30px; 
                      background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); 
                      color: white; text-decoration: none; border-radius: 8px; 
                      font-weight: bold; font-size: 16px;">
              Create Your First Album
            </a>
          </div>
          
          <div style="border-top: 2px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            <h4>Need Help?</h4>
            <p>Check out our <a href="${process.env.FRONTEND_URL}/docs">documentation</a> or 
            contact our <a href="${process.env.FRONTEND_URL}/support">support team</a>.</p>
          </div>
        </div>
        
        <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 14px;">
          <p>&copy; ${new Date().getFullYear()} PicEra Album Design. All rights reserved.</p>
          <p>This email was sent to ${user.email}</p>
        </div>
      </div>
    `
  }),

  // Album shared notification
  albumShared: (album, sender, message = '') => ({
    subject: `${sender.name} shared an album with you`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; color: white;">
          <h1 style="margin: 0;">Album Shared 📸</h1>
          <p style="font-size: 18px; opacity: 0.9;">${album.title}</p>
        </div>
        
        <div style="padding: 30px; background: #f9fafb;">
          <h2>Hi there,</h2>
          <p><strong>${sender.name}</strong> has shared an album with you for review.</p>
          
          <div style="background: white; border-radius: 10px; padding: 20px; margin: 20px 0; border: 1px solid #e5e7eb;">
            <h3 style="margin-top: 0;">${album.title}</h3>
            <p>${album.description || 'No description provided'}</p>
            
            <div style="display: flex; justify-content: space-between; margin-top: 20px;">
              <div>
                <strong>Pages:</strong> ${album.pageCount}
              </div>
              <div>
                <strong>Images:</strong> ${album.images?.length || 0}
              </div>
              <div>
                <strong>Status:</strong> ${album.status}
              </div>
            </div>
          </div>
          
          ${message ? `
            <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0;">
              <strong>Message from ${sender.name}:</strong>
              <p>${message}</p>
            </div>
          ` : ''}
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${process.env.FRONTEND_URL}/shared/${album._id}" 
               style="display: inline-block; padding: 15px 30px; 
                      background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); 
                      color: white; text-decoration: none; border-radius: 8px; 
                      font-weight: bold; font-size: 16px;">
              View Album
            </a>
          </div>
          
          <p>You can add comments, suggest changes, or approve the album directly from the viewer.</p>
        </div>
        
        <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 14px;">
          <p>&copy; ${new Date().getFullYear()} PicEra Album Design</p>
        </div>
      </div>
    `
  }),

  // Album status update
  albumStatusUpdate: (album, newStatus, updater) => ({
    subject: `Album "${album.title}" has been ${newStatus}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; color: white;">
          <h1 style="margin: 0;">Album ${newStatus.toUpperCase()} ✅</h1>
        </div>
        
        <div style="padding: 30px; background: #f9fafb;">
          <h2>Hello,</h2>
          <p>The album <strong>"${album.title}"</strong> has been <strong>${newStatus}</strong> by ${updater.name}.</p>
          
          <div style="background: white; border-radius: 10px; padding: 20px; margin: 20px 0; border: 1px solid #e5e7eb;">
            <h4>Album Details:</h4>
            <p><strong>Title:</strong> ${album.title}</p>
            <p><strong>Revision:</strong> ${album.currentRevision}</p>
            <p><strong>Updated By:</strong> ${updater.name}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${process.env.FRONTEND_URL}/album/${album._id}" 
               style="display: inline-block; padding: 15px 30px; 
                      background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); 
                      color: white; text-decoration: none; border-radius: 8px; 
                      font-weight: bold; font-size: 16px;">
              View Updated Album
            </a>
          </div>
          
          <p>If you have any questions, please contact ${updater.name} or our support team.</p>
        </div>
        
        <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 14px;">
          <p>&copy; ${new Date().getFullYear()} PicEra Album Design</p>
        </div>
      </div>
    `
  }),

  // Comment notification
  newComment: (album, commenter, comment) => ({
    subject: `New comment on "${album.title}"`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; color: white;">
          <h1 style="margin: 0;">New Comment 💬</h1>
        </div>
        
        <div style="padding: 30px; background: #f9fafb;">
          <h2>Hi there,</h2>
          <p><strong>${commenter.name}</strong> added a new comment to the album <strong>"${album.title}"</strong>.</p>
          
          <div style="background: white; border-radius: 10px; padding: 20px; margin: 20px 0; border: 1px solid #e5e7eb;">
            <div style="display: flex; align-items: center; margin-bottom: 15px;">
              <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); 
                         border-radius: 50%; display: flex; align-items: center; justify-content: center; 
                         color: white; font-weight: bold; margin-right: 10px;">
                ${commenter.name.charAt(0)}
              </div>
              <div>
                <strong>${commenter.name}</strong>
                <div style="font-size: 12px; color: #6b7280;">${new Date().toLocaleString()}</div>
              </div>
            </div>
            
            <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin-top: 10px;">
              <p style="margin: 0;">${comment.text}</p>
            </div>
            
            ${comment.pageNumber ? `
              <div style="margin-top: 10px; font-size: 14px; color: #6b7280;">
                <strong>Page:</strong> ${comment.pageNumber}
              </div>
            ` : ''}
          </div>
          
          <div style="text-align: center; margin: 40px 0;">
            <a href="${process.env.FRONTEND_URL}/album/${album._id}" 
               style="display: inline-block; padding: 15px 30px; 
                      background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); 
                      color: white; text-decoration: none; border-radius: 8px; 
                      font-weight: bold; font-size: 16px;">
              View Album & Reply
            </a>
          </div>
          
          <p>You can reply directly to this comment in the album viewer.</p>
        </div>
        
        <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 14px;">
          <p>&copy; ${new Date().getFullYear()} PicEra Album Design</p>
        </div>
      </div>
    `
  })
};

export default {
  sendEmail,
  emailTemplates,
  transporter
};