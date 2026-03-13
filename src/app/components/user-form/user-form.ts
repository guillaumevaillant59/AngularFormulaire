import { Component, EventEmitter, output, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css',
})
export class UserForm {
  userCreated = output()
  
  @Output()

  onUserAdded : EventEmitter<any> = new EventEmitter();

  
  user: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.user = this.formBuilder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [0, [Validators.required, Validators.min(18)]]
    });
  }

  

  subbmitted = false;


  private resetForm() : void {
    this.user.reset();
    this.subbmitted = false;
  }

  onSubmit() : void{
    this.subbmitted = true;
    if(this.user.valid) {
      this.onUserAdded.emit({ ...this.user.value, id: Date.now() });
      this.resetForm();
    }else {
      console.log('Form is invalid');
    }
  }

  get form() {
    return this.user.controls;
  }
}
