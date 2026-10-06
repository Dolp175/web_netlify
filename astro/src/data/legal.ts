import { business } from './business';
import { contact } from './contact';

// Identity from the legacy legal notices; address corrected by the holder during this audit.
// Supporting confirmations and outstanding provider contracts: docs/legal-audit.md.
export const legalIdentity = {
  name: 'Patrick Martínez Joyeux',
  taxId: '48526621W',
  address: 'Calle Cactus, 26 – 28039 Madrid',
  tradeName: business.name,
  email: contact.email,
  phone: business.phone,
  phoneHref: business.phoneHref,
};
