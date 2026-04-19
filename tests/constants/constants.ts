export const uuidRegexPattern = '[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}';
export const env = process.env.STAGING === '1' ? 'staging' : 'qa';
import { faker } from '@faker-js/faker';

export const omdAccount = {
  "qa": "Anchor Ophthalmology",
  "staging": "Stern Eye Specialists"
}

export const odAccount = {
  "qa": "Ensign Eyecare",
  "staging": "Mast Family Optometry"
}

export const ascAccount = {
  "qa": "Deerfield Surgery Center",
  "staging": "Lookout Surgery Center"
}

export const anesAccount = {
  "qa": "Galley Anesthesia Group",
  "staging": "Navy Anesthesia"
}

export const corpAccount = {
  "qa": "Automated Corporate Test",
  "staging": "Automation Corp"
}

export const referringOd = {
  "qa": {
    name: "Allison Engleton",
    OdPractice: "Ensign Eyecare"
  },
  "staging": "Lee Anne"
}

export const surgeon = {
  "qa": "Surgeon Activate Test",
  "staging": "Jane Doe"
}

export const facility = {
  "qa": "Automated Pause ASC",
  "staging": "Automated Pause ASC"
}

export const anesthesia = {
  "qa": "Automated Pause Anes",
  "staging": "Automated Pause Anes"
}

export const omdCredsNew = {
  "qa": "aaron+100@cofimd.com"
}

export const adminTestEmail = {
  "qa": "aaron+101@cofimd.com",
  "staging": "aaron+101@cofimd.com"
}

export const passwordTestEmail = {
  "qa": "aaron+102@cofimd.com",
  "staging": "aaron+102@cofimd.com"
}

export const staffTestEmail = {
  "qa": "aaron+103@cofimd.com",
  "staging": "aaron+103@cofimd.com"
}

export const proceduresInfo = {
  procedureName: `testProcedure_${faker.word.words()}`,
  unilateralFee: '20',
  bilateralFee: '800',
  odUnilateralFee: '8',
  odBilateralFee: '200',
  omd_discount: '20',
  partner_discount: '3',
  adjustmentAmount: '6',
  partnerUnilateral: '5',
  partnerBilateral: '7'
};

// The "downloads" folder is set to be ignored by git
export const downloadFolder = "downloads/";

export const invoiceInfo = {
  coManagingOD: (referringOd[env] as { name: string; OdPractice: string; }).name,
  odPractice: (referringOd[env] as { name: string; OdPractice: string; }).OdPractice,
  asc: ascAccount[env],
  anesthesia: anesthesia[env],
  surgeon: surgeon[env],
  facility: facility[env]
};

export const testUser = {
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  DOB: '06/19/2000',
  patientID: faker.number.octal()
};

export const testCards = {
  cardNumber: '4111111111111111',
  expiry: '05/26',
  cvv: '888',
  zip: '12345'
};  

export const testAch = {
  accountNumber: '223344556',
  routingNumber: '998877665',
  zip: '12345'
};

export const odHeaders = {
  activeOds: ['Name', 'Practice', 'Address', 'Custom OD Fee(s)', 'Participating in CareCredit', 'Participating in Alphaeon'],
  pausedOds: ['Name', 'Practice', 'Paused']
}; 

export const csvHeaders = {
  unpaid: [
    'Invoice #',
    'Patient',
    'DOB',
    'Patient ID',
    'Procedure',
    'Surgeon',
    'Surgery Date',
    'Your Amount',
    'Patient Total',
  ],
  paid: [
    'Invoice #',
    'Date Paid',
    'Method',
    'Status',
    'Patient',
    'DOB',
    'Patient ID',
    'Procedure',
    'Surgery Date',
    'Surgeon',
    'Your Amount',
    'Partner Total',
    'Patient Total',
    'Your Fees',
  ],
  deposits: [
    'Invoice #',
    'Patient',
    'Patient ID',
    'DOB',
    'Procedure',
    'Surgery Date',
    'Paid Date',
    'Gross $',
    'Fees',
    'Net $',
    'Transaction ID',
    'Deposit Date',
  ]
};

export const defaultListPageColumns = {
  unpaid: [
    'Invoice #',
    'Patient',
    'DOB',
    'Patient ID',
    'Surgery Date',
    'Patient Total',
] as const,
  paid: [
    'Invoice #',
    'Patient',
    'DOB',
    'Patient ID',
    'Status',
    'Date Paid',
    'Patient Total'
  ] as const,
};