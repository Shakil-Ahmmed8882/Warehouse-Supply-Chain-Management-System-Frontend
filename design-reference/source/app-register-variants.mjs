import { accent, fonts } from './app-kit.mjs';
import { build, css } from './app-auth-kit.mjs';

export default {
  section: 'app-register',
  title: 'StockFlow registration: five screens, three directions',
  note: 'All follow locked login 10. Left to right: A, B, C. In each, the white line of the logo draws what is happening and the square is the box. Words and fields are the ones in the app; names and emails are the sample company.',
  frame: { width: 1440, height: 900 }, cols: 3, accent, fonts, wait: 9000,
  base: css,
  variants: build([['register', 'Create account'], ['confirm', 'Confirm email'], ['company', 'Name your company'], ['staff', 'Team invitation'], ['supplier', 'Supplier invitation']]),
};
