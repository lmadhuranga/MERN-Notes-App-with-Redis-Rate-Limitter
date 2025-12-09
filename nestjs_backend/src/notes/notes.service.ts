import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { Note } from './schemas/note.schema';

@Injectable()
export class NotesService {
  constructor(@InjectModel(Note.name) private readonly noteModel: Model<Note>) {}

  async findAll(userId: string): Promise<Note[]> {
    return this.noteModel.find({ user: userId }).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string, userId: string): Promise<Note> {
    const note = await this.noteModel.findOne({ _id: id, user: userId }).exec();
    if (!note) {
      throw new NotFoundException('Note not found');
    }
    return note;
  }

  async create(createNoteDto: CreateNoteDto, userId: string): Promise<Note> {
    const note = new this.noteModel({ ...createNoteDto, user: userId });
    return note.save();
  }

  async update(id: string, updateNoteDto: UpdateNoteDto, userId: string): Promise<Note> {
    const note = await this.noteModel
      .findOneAndUpdate({ _id: id, user: userId }, updateNoteDto, { new: true })
      .exec();

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    return note;
  }

  async remove(id: string, userId: string): Promise<void> {
    const deleted = await this.noteModel.findOneAndDelete({ _id: id, user: userId }).exec();
    if (!deleted) {
      throw new NotFoundException('Note not found');
    }
  }
}
