import { Component, EventEmitter, output, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  userCreated = output<any>()
  
  

  onUserAdded : EventEmitter<any> = new EventEmitter();

  
  user: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.user = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [0, [Validators.required, Validators.min(18)]]
    });
  }

  

  submitted = false;


  private resetForm() : void {
    this.user.reset();
    this.submitted = false;
  }

  onSubmit() : void{
    this.submitted = true;
    if(this.user.invalid) {
      this.user.markAllAsTouched();
    return;
    }
    this.onUserAdded.emit({ ...this.user.value, id: Date.now() });
    this.resetForm();
    
  }

  get form() {
    return this.user.controls;
  }
}
