import { program } from 'commander';
import contacts from './contacts.js';

program
  .option('-a, --action <type>')
  .option('-i, --id <type>')
  .option('-n, --name <type>')
  .option('-e, --email <type>')
  .option('-p, --phone <type>');

program.parse();
const options = program.opts();

async function invokeAction({ action, id, name, email, phone }) {
  switch (action) {
    case 'list': {
      const all = await contacts.listContacts();
      console.table(all);
      break;
    }

    case 'get': {
      const contact = await contacts.getContactById(id);
      console.log(contact);
      break;
    }

    case 'add': {
      const newContact = await contacts.addContact(name, email, phone);
      console.log(newContact);
      break;
    }

    case 'remove': {
      const removed = await contacts.removeContact(id);
      console.log(removed);
      break;
    }

    default:
      console.warn('Unknown action:', action);
  }
}

invokeAction(options);
