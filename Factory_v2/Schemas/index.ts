import { grade6 } from './grade6';
import { grade7 } from './grade7';
import { grade8 } from './grade8';
import { grade9 } from './grade9';
import { grade10 } from './grade10';
import { grade_general } from './grade_general';
import { V2Blueprint } from '../types';

export const v2Curriculum: Record<string, V2Blueprint> = {
    ...grade_general,
    ...grade6,
    ...grade7,
    ...grade8,
    ...grade9,
    ...grade10,
};