import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Student } from './interface/student.interface';
import { Model } from 'mongoose';
import { StudentDTO } from './dto/student.dto';

@Injectable()
export class StudentService {
     constructor(@InjectModel('student') private studenttModel: Model<Student>) {}
    getstudent():string{
        return " Hi this is Student from service";
    }
    async createStudent(data:StudentDTO):Promise<Student>{
        const student= new this.studenttModel(data)
        return await student.save();
    }
}
