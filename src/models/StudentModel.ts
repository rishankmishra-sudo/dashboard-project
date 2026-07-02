import type {Student}

from "../types/Student";
export class StudentModel
implements Student

{

id:number;
name:string;
username:string;
email:string;
street:string;
city:string;
college:string;

constructor(
student:any
){
this.id=
student.id;
this.name=
student.name;
this.username=
student.username;
this.email=
student.email;
this.street=
student.address.street;
this.city=
student.address.city;
this.college=
student.college.name;
}

}