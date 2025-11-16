import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from "@angular/forms";
import { AuthService } from 'auth';




@Component({
  selector: 'app-forgetpassword',
  imports: [RouterLink, ɵInternalFormsSharedModule,ReactiveFormsModule],
  templateUrl: './forgetpassword.component.html',
  styleUrl: './forgetpassword.component.css'
})
export class ForgetpasswordComponent implements OnInit {

private readonly formBuilder = inject(FormBuilder);
private readonly router = inject(Router);
msgError:string="";
//_authService=inject(AuthService);



verifyEmail!:FormGroup;
verifyCode!:FormGroup;
resetpassword!:FormGroup;

 step:number=1;

ngOnInit(): void {
    this.initForm();
}
initForm():void{

this.verifyEmail=this.formBuilder.group({
email:[null , [Validators.required, Validators.email]]
})

this.verifyCode=this.formBuilder.group({
resetCode:[null , [Validators.required]]
})

this.resetpassword=this.formBuilder.group({
email:[null , [Validators.required, Validators.email]],
newPassword:[null , [Validators.required,  Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]]
})

 
}

//==================================
formOne():void{
if(this.verifyEmail.valid){


  this._authService.forgetPassword(this.verifyEmail.value).subscribe({
next:(response)=>{
  console.log(response);
  this.step=2;
},
error:(err)=>{
  console.log(err);
  this.msgError= err.error.message
}
})
}


}
//==================================
formTow():void{
if(this.verifyCode.valid){


  this._authService.verifyCode(this.verifyCode.value).subscribe({
next:(response)=>{
  console.log(response);
  this.step=3;
},
error:(err)=>{
  console.log(err);
   this.msgError= err.error.message
  
}
})
}


}

//==================================

formThree():void{
if(this.resetpassword.valid){


  this._authService.resetpassword(this.resetpassword.value).subscribe({
next:(response)=>{
  console.log(response);
this.router.navigate(['/signin']);
},
error:(err)=>{
  console.log(err);
  this.msgError= err.error.message
}

})
}


}


_authService=inject(AuthService);
 }
