import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { Note } from './schemas/note.schema';
import { NotesService } from './notes.service';

@Controller('notes')
@UseGuards(JwtAuthGuard)
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  async findAll(@Req() req: Request & { userId: string }): Promise<Note[]> {
    return this.notesService.findAll(req.userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request & { userId: string }): Promise<Note> {
    return this.notesService.findOne(id, req.userId);
  }

  @Post()
  async create(
    @Body() createNoteDto: CreateNoteDto,
    @Req() req: Request & { userId: string },
  ): Promise<{ message: string; note: Note }> {
    const note = await this.notesService.create(createNoteDto, req.userId);
    return { message: 'Note created successfully', note };
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateNoteDto: UpdateNoteDto,
    @Req() req: Request & { userId: string },
  ): Promise<{ message: string; note: Note }> {
    const note = await this.notesService.update(id, updateNoteDto, req.userId);
    return { message: 'Note updated successfully', note };
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: Request & { userId: string }): Promise<{ message: string }> {
    await this.notesService.remove(id, req.userId);
    return { message: 'Note deleted successfully !' };
  }
}
