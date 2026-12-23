export const links = {
  email: 'alisiddiquia22@yahoo.com',
  github: 'https://github.com/alisid-0',
  linkedin: 'https://www.linkedin.com/in/ali-a-siddiqui/',
  // /resume always serves public/Ali_Siddiqui_Resume.pdf (see vercel.json).
  // The preview copy ships without the PDF.
  resume: import.meta.env.MODE === 'preview' ? null : '/resume',
}
