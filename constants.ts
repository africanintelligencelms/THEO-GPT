
import { DoctrineTopic, BiblePassage } from './types';

export const DOCTRINE_TOPICS: DoctrineTopic[] = [
  { id: '1', name: 'The Trinity', description: 'The nature of God as Father, Son, and Holy Spirit.', keyVerse: 'Matthew 28:19' },
  { id: '2', name: 'Justification by Faith', description: 'Being made righteous in the sight of God through faith in Jesus Christ.', keyVerse: 'Romans 5:1' },
  { id: '3', name: 'The Deity of Christ', description: 'The biblical teaching that Jesus Christ is fully God.', keyVerse: 'John 1:1-5' },
  { id: '4', name: 'The Atonement', description: 'Christ\'s sacrificial death to reconcile believers to God.', keyVerse: '1 John 2:2' },
  { id: '5', name: 'The Resurrection', description: 'The bodily rising of Jesus from the dead.', keyVerse: '1 Corinthians 15:3-4' },
  { id: '6', name: 'Inspiration of Scripture', description: 'The Bible as the divinely inspired Word of God.', keyVerse: '2 Timothy 3:16' },
  { id: '7', name: 'Salvation', description: 'Deliverance from sin and its consequences.', keyVerse: 'Ephesians 2:8-9' },
  { id: '8', name: 'The Church', description: 'The body of Christ, composed of all believers.', keyVerse: 'Ephesians 1:22-23' },
];

export const BIBLE_PASSAGES: { [key: string]: BiblePassage } = {
  'John 1:1-5': {
    reference: 'John 1:1-5 (KJV)',
    text: '1 In the beginning was the Word, and the Word was with God, and the Word was God. 2 The same was in the beginning with God. 3 All things were made by him; and without him was not any thing made that was made. 4 In him was life; and the life was the light of men. 5 And the light shineth in darkness; and the darkness comprehended it not.'
  },
  'Matthew 28:19': {
    reference: 'Matthew 28:19 (KJV)',
    text: 'Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:'
  },
  'Romans 5:1': {
    reference: 'Romans 5:1 (KJV)',
    text: 'Therefore being justified by faith, we have peace with God through our Lord Jesus Christ:'
  },
  '1 John 2:2': {
    reference: '1 John 2:2 (KJV)',
    text: 'And he is the propitiation for our sins: and not for ours only, but also for the sins of the whole world.'
  },
  '1 Corinthians 15:3-4': {
    reference: '1 Corinthians 15:3-4 (KJV)',
    text: '3 For I delivered unto you first of all that which I also received, how that Christ died for our sins according to the scriptures; 4 And that he was buried, and that he rose again the third day according to the scriptures:'
  },
  '2 Timothy 3:16': {
    reference: '2 Timothy 3:16 (KJV)',
    text: 'All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness:'
  },
  'Ephesians 2:8-9': {
    reference: 'Ephesians 2:8-9 (KJV)',
    text: '8 For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: 9 Not of works, lest any man should boast.'
  },
  'Ephesians 1:22-23': {
    reference: 'Ephesians 1:22-23 (KJV)',
    text: '22 And hath put all things under his feet, and gave him to be the head over all things to the church, 23 Which is his body, the fulness of him that filleth all in all.'
  }
};
