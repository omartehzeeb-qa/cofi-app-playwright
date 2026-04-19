// @ts-check
import { 
    omdAccount, 
    odAccount, 
    ascAccount, 
    anesAccount, 
    corpAccount,
    omdCredsNew,
    staffTestEmail, 
    passwordTestEmail, 
    adminTestEmail,
    env
  } from './constants.js';
    

export const testAccounts = {
    omd_account: omdAccount[env],
    od_account: odAccount[env],
    asc_account: ascAccount[env],
    anes_account: anesAccount[env],
    corp_account: corpAccount[env]
}

export function getCredentials(role = 'default') {
    const credentials = {
      email: process.env.LOGIN_EMAIL || '',
      password: process.env.LOGIN_PASSWORD || '',
    };
  
    switch(role) {
      case 'omdNew':
        credentials.email = omdCredsNew[env];
        break;
      case 'staff':
        credentials.email = staffTestEmail[env];
        break;
      case 'passwordTest':
        credentials.email = passwordTestEmail[env];
        break;
      case 'admin':
        credentials.email = adminTestEmail[env];
        break;
    }
    return credentials;
}