
export const sendEmail = async (name: string, email: string, message: string) => {
  try {
    // Gọi trực tiếp đến REST API của EmailJS 
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: 'service_ke4d3bx',
        template_id: 'template_xs4bjfe',
        user_id: 'kVwZnT2qonAwSuSj_', 
        template_params: {
          name: name,
          email: email,
          message: message,
        },
      }),
    });

    // EmailJS trả về status 200 nếu gửi mail thành công
    if (response.status === 200) {
      return true;
    } else {
      const errorText = await response.text();
      console.log('EmailJS API Error:', errorText);
      return false;
    }
  } catch (error) {
    console.log('Fetch Email Error:', error);
    return false;
  }
};