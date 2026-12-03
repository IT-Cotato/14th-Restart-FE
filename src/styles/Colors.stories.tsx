import type { Meta, StoryObj } from '@storybook/react-vite';

// Tailwind는 클래스 이름을 문자열 그대로 스캔하므로 `bg-primary-${step}`처럼 조합하지 않고 전체 이름을 적는다.
type Swatch = { step: number; className: string; hex: string };

const primary: Swatch[] = [
  { step: 100, className: 'bg-primary-100', hex: '#D5E3FE' },
  { step: 200, className: 'bg-primary-200', hex: '#ACC5FE' },
  { step: 300, className: 'bg-primary-300', hex: '#84A4FB' },
  { step: 400, className: 'bg-primary-400', hex: '#6389F9' },
  { step: 500, className: 'bg-primary-500', hex: '#315EF5' },
  { step: 600, className: 'bg-primary-600', hex: '#2347D2' },
  { step: 700, className: 'bg-primary-700', hex: '#1834B0' },
  { step: 800, className: 'bg-primary-800', hex: '#0F238E' },
  { step: 900, className: 'bg-primary-900', hex: '#081775' },
];

const gray: Swatch[] = [
  { step: 100, className: 'bg-gray-100', hex: '#FFFFFF' },
  { step: 200, className: 'bg-gray-200', hex: '#E7EBF1' },
  { step: 300, className: 'bg-gray-300', hex: '#CDD4DF' },
  { step: 400, className: 'bg-gray-400', hex: '#ABB5C4' },
  { step: 500, className: 'bg-gray-500', hex: '#8490A2' },
  { step: 600, className: 'bg-gray-600', hex: '#5E6878' },
  { step: 700, className: 'bg-gray-700', hex: '#3D4655' },
  { step: 800, className: 'bg-gray-800', hex: '#202631' },
  { step: 900, className: 'bg-gray-900', hex: '#02060D' },
];

const success: Swatch[] = [
  { step: 100, className: 'bg-success-100', hex: '#F8FBF0' },
  { step: 300, className: 'bg-success-300', hex: '#E0F5BF' },
  { step: 500, className: 'bg-success-500', hex: '#63CE05' },
];

const warning: Swatch[] = [
  { step: 100, className: 'bg-warning-100', hex: '#FFFDF3' },
  { step: 300, className: 'bg-warning-300', hex: '#FDF4C4' },
  { step: 500, className: 'bg-warning-500', hex: '#FFC700' },
];

const danger: Swatch[] = [
  { step: 100, className: 'bg-danger-100', hex: '#FBE9D8' },
  { step: 300, className: 'bg-danger-300', hex: '#F3AA87' },
  { step: 500, className: 'bg-danger-500', hex: '#FF4B30' },
];

type SwatchGroupProps = { title: string; swatches: Swatch[] };

function SwatchGroup({ title, swatches }: SwatchGroupProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-subtitle-1 text-gray-900">{title}</h3>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
        {swatches.map(({ step, className, hex }) => (
          <div key={className} className="flex flex-col gap-1">
            <div className={`h-16 rounded-lg border border-gray-200 ${className}`} />
            <span className="text-label-2 text-gray-900">{step}</span>
            <span className="text-caption-1 text-gray-500">{hex}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// 컴포넌트가 아닌 디자인 토큰 문서라서 component/args 없이 render로 작성한다.
const meta = {
  title: 'Design System/Colors',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  render: () => <SwatchGroup title="Primary" swatches={primary} />,
};

export const Gray: Story = {
  render: () => <SwatchGroup title="Gray" swatches={gray} />,
};

export const Semantic: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <SwatchGroup title="Success" swatches={success} />
      <SwatchGroup title="Warning" swatches={warning} />
      <SwatchGroup title="Danger" swatches={danger} />
    </div>
  ),
};
