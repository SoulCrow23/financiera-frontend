export class LoginComponent {
  email = '';
  password = '';

  login() {
    console.log('Login attempt', this.email, this.password);
  }
}
