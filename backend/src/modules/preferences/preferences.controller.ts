import { Controller, Post, Body, Get, Query, ParseUUIDPipe } from '@nestjs/common';
import { PreferencesService } from './preferences.service';
import { CreatePreferenceDto } from './dto/create-preference.dto';

@Controller('preferences')
export class PreferencesController {
  constructor(private readonly preferencesService: PreferencesService) {}

  @Post()
  create(@Body() dto: CreatePreferenceDto) {
    return this.preferencesService.create(dto);
  }

  @Get()
  findByUser(@Query('userId', ParseUUIDPipe) userId: string) {
    return this.preferencesService.findByUser(userId);
  }
}
