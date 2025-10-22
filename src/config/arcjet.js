import arcjet, { detectBot, tokenBucket, shield } from '@arcjet/node';
import { slidingWindow } from '@arcjet/node';

const aj = arcjet({
  key: process.env.ARCJET_KEY,
  rules: [
    shield({ mode: 'LIVE' }),

    detectBot({
      mode: 'LIVE',

      allow: ['CATEGORY:SEARCH_ENGINE', 'CATEGORY:PREVIEW', 'POSTMAN'],
    }),

    slidingWindow({
      mode: 'LIVE',
      interval: '2s',
      max: 5, //per minute
    }),
  ],
});

export default aj;
