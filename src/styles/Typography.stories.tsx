import type { Meta, StoryObj } from '@storybook/react-vite';

type TextSample = { name: string; className: string; spec: string };

const textSamples: TextSample[] = [
  { name: 'Header', className: 'text-header', spec: 'Bold · 32 · 140%' },
  { name: 'Title 1', className: 'text-title-1', spec: 'Bold · 24 · 140%' },
  { name: 'Title 2', className: 'text-title-2', spec: 'Bold · 18 · 140%' },
  { name: 'Title 3', className: 'text-title-3', spec: 'Bold · 16 · 140%' },
  { name: 'Subtitle 1', className: 'text-subtitle-1', spec: 'SemiBold · 18 · 140%' },
  { name: 'Subtitle 2', className: 'text-subtitle-2', spec: 'SemiBold · 16 · 140%' },
  { name: 'Subtitle 3', className: 'text-subtitle-3', spec: 'SemiBold · 14 · 140%' },
  { name: 'Body 1', className: 'text-body-1', spec: 'Regular · 18 · 160%' },
  { name: 'Body 2', className: 'text-body-2', spec: 'Regular · 16 · 160%' },
  { name: 'Body 3', className: 'text-body-3', spec: 'Regular · 14 · 160%' },
  { name: 'Label 1', className: 'text-label-1', spec: 'SemiBold · 16 · 140%' },
  { name: 'Label 2', className: 'text-label-2', spec: 'SemiBold · 14 · 140%' },
  { name: 'Label 3', className: 'text-label-3', spec: 'SemiBold · 12 · 140%' },
  { name: 'Caption 1', className: 'text-caption-1', spec: 'Regular · 12 · 140%' },
  { name: 'Caption 2', className: 'text-caption-2', spec: 'Regular · 10 · 140%' },
];

const SAMPLE_TEXT = '스포카 한 산스 네오 The quick brown fox 0123456789';

// 컴포넌트가 아닌 디자인 토큰 문서라서 component/args 없이 render로 작성한다.
// TODO: 타이포 값이 확정되면 spec 문구도 theme.css와 함께 수정한다.
const meta = {
  title: 'Design System/Typography',
  parameters: { layout: 'padded' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  render: () => (
    <div className="flex flex-col divide-y divide-gray-200">
      {textSamples.map(({ name, className, spec }) => (
        <div key={name} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[160px_1fr] sm:gap-4">
          <div className="flex flex-col">
            <span className="text-label-2 text-gray-900">{name}</span>
            <span className="text-caption-1 text-gray-500">{spec}</span>
          </div>
          <p className={`${className} text-gray-900`}>{SAMPLE_TEXT}</p>
        </div>
      ))}
    </div>
  ),
};

export const BodyOverrides: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-body-2 text-gray-900">기본: Regular, 행간 160%</p>
      <p className="text-body-2 font-medium text-gray-900">font-medium: Medium, 행간 160%</p>
      <p className="text-body-2 leading-[1.4] text-gray-900">leading-[1.4]: Regular, 행간 140%</p>
      <p className="text-body-2 leading-[1.4] font-medium text-gray-900">
        font-medium + leading-[1.4]: Medium, 행간 140%
      </p>
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-title-2 font-normal text-gray-900">Regular 400 · 스포카 한 산스 네오</p>
      <p className="text-title-2 font-medium text-gray-900">Medium 500 · 스포카 한 산스 네오</p>
      <p className="text-title-2 font-semibold text-gray-900">SemiBold 600 · 스포카 한 산스 네오</p>
      <p className="text-title-2 font-bold text-gray-900">Bold 700 · 스포카 한 산스 네오</p>
    </div>
  ),
};
