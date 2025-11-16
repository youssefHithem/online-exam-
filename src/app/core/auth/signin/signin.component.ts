import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from 'auth';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.css'
})
export class SigninComponent {
private readonly router=inject(Router)
msgError:string="";


loginForm = new FormGroup(
    {
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [
        Validators.required,
        Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
      ]),
    
    },


  );

  

  submitForm(): void {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);
    }

     this._authService.login(this.loginForm.value).subscribe({
    next:(res)=>{
      console.log(res);

      if(res.message==='success'){
       
        this.msgError= '';
setTimeout(() => {
  this.router.navigate(['home'])  //home page==>
}, 1000);
      }
    },
    error:(err)=>{
      console.log(err);
      this.msgError= err.error.message
    }
  });
  }

_authService=inject(AuthService)


}
