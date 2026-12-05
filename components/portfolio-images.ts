import type { StaticImageData } from 'next/image';
import type { ProjectImageKey } from '@/data/projects';

import heroNeuralImg from '@/src/assets/images/hero_neural_architecture_1796455486699.jpg';
import roadsafeImg from '@/src/assets/images/project_roadsafe_ai_1796455489268.jpg';
import learnsenseImg from '@/src/assets/images/project_learnsense_ai_1796455487522.jpg';
import taskflowImg from '@/src/assets/images/project_taskflow_pro_1796455488034.jpg';
import hotelImg from '@/src/assets/images/project_hotel_reservation_1796455487818.jpg';
import attendeaseImg from '@/src/assets/images/project_attendease_system_1796455489753.jpg';

export const HERO_IMAGE = heroNeuralImg;

export const PROJECT_IMAGES: Record<ProjectImageKey, StaticImageData> = {
  roadsafe: roadsafeImg,
  learnsense: learnsenseImg,
  taskflow: taskflowImg,
  hotel: hotelImg,
  attendease: attendeaseImg,
};
