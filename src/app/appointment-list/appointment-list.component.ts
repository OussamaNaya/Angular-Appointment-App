import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';  
import { Title } from '@angular/platform-browser';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})

export class AppointmentListComponent implements OnInit{
      newAppointementTitle : string = "";
      newAppointementDate : Date = new Date();

      appointments : Appointment[] = [];

      ngOnInit(): void {
        let savedAppointments = localStorage.getItem("appointments");
        this.appointments = savedAppointments ? JSON.parse(savedAppointments) : [];
      }      
        
      addAppointment(){
        if(this.newAppointementTitle.trim().length && this.newAppointementDate)
        {
          let newAppointment : Appointment = {
            id : Date.now(),
            title : this.newAppointementTitle,
            date : this.newAppointementDate
          }

          this.appointments.push(newAppointment);
          localStorage.setItem("appointments", JSON.stringify(this.appointments));

          this.newAppointementTitle = "";
          this.newAppointementDate = new Date();
        }
        else
        {
          alert("Merci de saiair les donnees !")
        }
      }

      deleteAppointment(index : number){
        this.appointments.splice(index, 1);
        localStorage.setItem("appointments", JSON.stringify(this.appointments));
      }
}
