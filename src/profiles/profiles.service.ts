import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID, UUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles = [
    {
      id: randomUUID(),
      name: 'John Doe',
      age: 30,
      location: 'New York',
    },
    {
      id: randomUUID(),
      name: 'Jane Smith',
      age: 25,
      location: 'Los Angeles',
    },
    {
      id: randomUUID(),
      name: 'Alice Johnson',
      age: 28,
      location: 'Chicago',
    },
  ];

  findAll() {
    return this.profiles;
  }

  findOne(id: UUID) {
    const matchingProfile = this.profiles.find((profile) => profile.id === id);
    if (!matchingProfile) {
      throw new NotFoundException(`Profile with id ${id} not found`);
    }
    return matchingProfile;
  }

  create(createProfileDto: CreateProfileDto) {
    const newProfile = {
      id: randomUUID(),
      ...createProfileDto,
    };
    this.profiles.push(newProfile);
    return newProfile;
  }

  update(id: UUID, updateProfileDto: UpdateProfileDto) {
    const profileIndex = this.profiles.findIndex(
      (profile) => profile.id === id,
    );
    if (profileIndex === -1) {
      throw new NotFoundException(`Profile with id ${id} not found`);
    }
    const updatedProfile = {
      ...this.profiles[profileIndex],
      ...updateProfileDto,
    };
    this.profiles[profileIndex] = updatedProfile;
    return updatedProfile;
  }

  remove(id: UUID) {
    const profileIndex = this.profiles.findIndex(
      (profile) => profile.id === id,
    );
    if (profileIndex === -1) {
      throw new NotFoundException(`Profile with id ${id} not found`);
    }
    const removedProfile = this.profiles[profileIndex];
    this.profiles.splice(profileIndex, 1);
    return removedProfile;
  }
}
