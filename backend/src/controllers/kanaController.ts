import { Request, Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

interface KanaCharacter {
  char_id: string;
  character: string;
  romanization: string;
}

const loadKanaData = (type: 'hiragana' | 'katakana'): KanaCharacter[] => {
  const filePath = path.join(__dirname, '../../../../json', `${type}.json`);
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

export const getHiragana = (req: Request, res: Response): void => {
  try {
    const data = loadKanaData('hiragana');
    res.json(data);
  } catch (error) {
    console.error('Get hiragana error:', error);
    res.status(500).json({ message: 'Failed to load hiragana data' });
  }
};

export const getKatakana = (req: Request, res: Response): void => {
  try {
    const data = loadKanaData('katakana');
    res.json(data);
  } catch (error) {
    console.error('Get katakana error:', error);
    res.status(500).json({ message: 'Failed to load katakana data' });
  }
};

export const getRandomCharacter = (req: Request, res: Response): void => {
  try {
    const { type } = req.params;

    if (type !== 'hiragana' && type !== 'katakana') {
      res.status(400).json({ message: 'Invalid type. Must be hiragana or katakana' });
      return;
    }

    const data = loadKanaData(type);
    const randomIndex = Math.floor(Math.random() * data.length);
    res.json(data[randomIndex]);
  } catch (error) {
    console.error('Get random character error:', error);
    res.status(500).json({ message: 'Failed to get random character' });
  }
};
