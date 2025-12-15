import { config } from 'dotenv';
config();

import '@/ai/flows/generate-blog-topics.ts';
import '@/ai/flows/generate-blog-post-from-topic.ts';