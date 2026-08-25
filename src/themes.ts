export interface ThemePalette {
  name: string;
  colors: {
    cream: string[];
    warm: string[];
    peach: string[];
    rose: string[];
    bark: string[];
  };
}

export const THEMES: ThemePalette[] = [
  {
    name: 'Earthy Modern',
    colors: {
      cream: ['#FFF8F0', '#FFEFD6', '#FFE4BA', '#FFD899', '#F5E6D3'],
      warm: ['#FEFCF9', '#F9EDE0', '#F0DCC8', '#E4CBAE', '#D4B896'],
      peach: ['#FFF5F0', '#FFE0D0', '#FFCAB0', '#FFB490', '#E8967A'],
      rose: ['#FFF5F5', '#FFE0E0', '#FFCAC8', '#FFB4B0', '#C08080'],
      bark: ['#F5F0EB', '#E8DDD3', '#D4C4B0', '#B8A08A', '#7D6450', '#5E4A3A', '#443528', '#2D221A', '#1A130F'],
    },
  },
  {
    name: 'Neon Brights',
    colors: {
      cream: ['#FFFEF5', '#FFFDE8', '#FFFBCC', '#FFF8A3', '#E8E0C0'],
      warm: ['#FEFCFA', '#FFF8E8', '#FFF0CC', '#FFE8AA', '#D4C8A0'],
      peach: ['#FFF5F0', '#FFD0B8', '#FFA888', '#FF8058', '#E86040'],
      rose: ['#FFF5F8', '#FFD0E0', '#FFA0C0', '#FF70A0', '#D04080'],
      bark: ['#F0F0F0', '#D0D0D0', '#A0A0A0', '#707070', '#404040', '#303030', '#202020', '#151515', '#0A0A0A'],
    },
  },
  {
    name: 'Soft Pastels',
    colors: {
      cream: ['#FFFDFB', '#FFF9F5', '#FFF3EB', '#FFEDE0', '#F5DDD0'],
      warm: ['#FEFCFA', '#FDF9F5', '#FAF3EC', '#F5EBE0', '#E0CEC0'],
      peach: ['#FFF5F3', '#FFECE8', '#FFD9D0', '#FFC2B5', '#FF9E8B'],
      rose: ['#FFF5F7', '#FFECF0', '#FFD5DC', '#FFBCC7', '#FF8A9D'],
      bark: ['#F5F0EB', '#E8DDD3', '#D4C4B0', '#B8A08A', '#7D6450', '#5E4A3A', '#443528', '#2D221A', '#1A130F'],
    },
  },
  {
    name: 'Rich Jewel Tones',
    colors: {
      cream: ['#FFF8F0', '#FFEEDD', '#FFDDBB', '#FFCC99', '#D4AA77'],
      warm: ['#FEFCF9', '#F5E8D8', '#E8D4B8', '#D8BEA0', '#C0A080'],
      peach: ['#FFF5F0', '#FFD8C8', '#FFB8A0', '#FF9878', '#CC6848'],
      rose: ['#FFF5F8', '#FFD8E8', '#FFB0C8', '#FF88A8', '#CC4878'],
      bark: ['#F5F0EB', '#E0D0C0', '#C8A888', '#A08060', '#5E4030', '#4A3020', '#382018', '#251510', '#180C08'],
    },
  },
  {
    name: 'Trendy Warm',
    colors: {
      cream: ['#FFFBF5', '#FFF5E8', '#FFEDD5', '#FFE4BE', '#E0CCA0'],
      warm: ['#FEFCFA', '#FBF3E8', '#F5E8D5', '#EDD8BE', '#D0C0A0'],
      peach: ['#FFF5F2', '#FFE5DA', '#FFD0BE', '#FFB8A0', '#E09070'],
      rose: ['#FFF5F5', '#FFE8E8', '#FFD0D0', '#FFB8B8', '#D09090'],
      bark: ['#F5F0EB', '#E8DDD3', '#D4C4B0', '#B8A08A', '#7D6450', '#5E4A3A', '#443528', '#2D221A', '#1A130F'],
    },
  },
];
