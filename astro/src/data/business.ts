const phone = '611 754 389';
const url = 'https://tucerrajerolocal.com';

// Identidad comercial; el domicilio jurídico privado no pertenece a estos datos.
export const business = {
  name: 'Tu Cerrajero Local',
  phone,
  phoneHref: `tel:+34${phone.replaceAll(' ', '')}`,
  whatsappHref: `https://wa.me/34${phone.replaceAll(' ', '')}`,
  hours: 'Todos los días, de 7:00 a 24:00',
  telephone: `+34 ${phone}`,
  email: 'info@tucerrajerolocal.com',
  url,
  logo: `${url}/images/header/logo.png`,
  id: `${url}/#negocio`,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '07:00',
    closes: '24:00',
  }],
} as const;
