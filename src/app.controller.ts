import { Controller, Get,Put,Param,Post,Body} from '@nestjs/common';
import { AppService } from './app.service';

@Controller('hi')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Put()
  putHello():string{
    return this.appService.putHello()
  }

 @Get(':id')
  getOne(@Param('id') id: string): string {
  return id;
  }

  @Post()
  create(@Body('name') name:string):string{
    return "hi" +name;
  }
}


