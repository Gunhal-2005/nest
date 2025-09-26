import { Body, Controller ,Get,Post} from '@nestjs/common';
import { StudentService } from './student.service';
import {StudentDTO} from'./dto/student.dto'
import { Student } from './interface/student.interface';

@Controller('student')
export class StudentController {
    constructor(private readonly studentservice:StudentService){}
    @Get()
    getStudent():string{
        return this.studentservice.getstudent();
    }

    @Post()
       async createStudent(@Body() data:StudentDTO):Promise<Student>{
            return await this.studentservice.createStudent(data);
        }
    
}
