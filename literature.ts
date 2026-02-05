export interface LiteratureItem {
  id: number;
  author: string;
  work: string;
  category: 'prose' | 'poetry';
}

export const proseData: LiteratureItem[] = [
  { id: 1, author: 'प्रतापनारायण मिश्र', work: 'बात', category: 'prose' },
  { id: 2, author: 'श्रीराम शर्मा', work: 'स्मृति', category: 'prose' },
  { id: 3, author: 'धर्मवीर भारती', work: 'ठेले पर हिमालय', category: 'prose' },
  { id: 4, author: 'प्रेमचन्द', work: 'मन्त्र', category: 'prose' },
  { id: 5, author: 'आचार्य हजारी प्रसाद द्विवेदी', work: 'गुरु नानक', category: 'prose' },
  { id: 6, author: 'महादेवी वर्मा', work: 'गिल्लू', category: 'prose' },
  { id: 7, author: 'काका कालेलकर', work: 'निष्ठामूर्ति कस्तूरबा', category: 'prose' },
  { id: 8, author: 'रवीन्द्रनाथ टैगोर', work: 'तोता', category: 'prose' },
];

export const poetryData: LiteratureItem[] = [
  { id: 9, author: 'कबीरदास', work: 'साखी', category: 'poetry' },
  { id: 10, author: 'मीराबाई', work: 'पदावली', category: 'poetry' },
  { id: 11, author: 'रहीम', work: 'दोहा', category: 'poetry' },
  { id: 12, author: 'जयशंकर प्रसाद', work: 'पुनर्मिलन', category: 'poetry' },
  { id: 13, author: 'भारतेन्दु हरिश्चन्द्र', work: 'प्रेम-माधुरी', category: 'poetry' },
  { id: 14, author: 'सूर्यकान्त त्रिपाठी \'निराला\'', work: 'दान', category: 'poetry' },
  { id: 15, author: 'मैथिलीशरण गुप्त', work: 'पंचवटी', category: 'poetry' },
  { id: 16, author: 'हरिवंश राय बच्चन', work: 'पथ की पहचान', category: 'poetry' },
  { id: 17, author: 'संत रैदास', work: 'प्रभु जी तुम चंदन हम पानी', category: 'poetry' },
  { id: 18, author: 'नागार्जुन', work: 'बादल को घिरते देखा है', category: 'poetry' },
  { id: 19, author: 'सोहनलाल द्विवेदी', work: 'उन्हें प्रणाम', category: 'poetry' },
  { id: 20, author: 'केदारनाथ अग्रवाल', work: 'अच्छा होता', category: 'poetry' },
];

export const allData: LiteratureItem[] = [...proseData, ...poetryData];
