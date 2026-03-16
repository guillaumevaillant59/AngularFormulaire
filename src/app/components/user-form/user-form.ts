import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import User from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  @Output() onUserAdded: EventEmitter<User> = new EventEmitter<User>();

  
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
    if(this.user.valid) {
      const user: User = {
        id: Date.now(),
        name: this.user.value.name,
        email: this.user.value.email,
        age: this.user.value.age
      };
      this.onUserAdded.emit(user);
      this.resetForm();
    }
    
    
  }

  get form() {
    return this.user.controls;
  }
}
