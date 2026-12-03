import type { Meta, StoryObj } from '@storybook/react-vite';

type TextSample = { name: string; className: string; spec: string };

const textSamples: TextSample[] = [
  { name: 'Header', className: 'text-header', spec: 'Bold · 32' },
  { name: 'Title 1', className: 'text-title-1', spec: 'Bold · 24' },
  { name: 'Title 2', className: 'text-title-2', spec: 'Bold · 18' },
  { name: 'Title 3', className: 'text-title-3', spec: 'Bold · 16' },
  { name: 'Subtitle 1', className: 'text-subtitle-1', spec: 'Medium · 18' },
  { name: 'Subtitle 2', className: 'text-subtitle-2', spec: 'Medium · 16' },
  { name: 'Subtitle 3', className: 'text-subtitle-3', spec: 'Medium · 14' },
  { name: 'Body 1', className: 'text-body-1', spec: 'Regular(기본) / Medium · 18' },
  { name: 'Body 2', className: 'text-body-2', spec: 'Regular(기본) / Medium · 16' },
  { name: 'Body 3', className: 'text-body-3', spec: 'Regular(기본) / Medium · 14' },
  { name: 'Label 1', className: 'text-label-1', spec: 'Medium · 16' },
  { name: 'Label 2', className: 'text-label-2', spec: 'Medium · 14' },
  { name: 'Caption 1', className: 'text-caption-1', spec: 'Regular · 12' },
  { name: 'Caption 2', className: 'text-caption-2', spec: 'Regular · 10' },
];

const SAMPLE_TEXT = '스포카 한 산스 네오 The quick brown fox 0123456789';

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
        <div key={name} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[200px_1fr] sm:gap-4">
          <div className="flex flex-col">
            <span className="text-label-2 text-gray-900">{name}</span>
            <span className="text-caption-1 text-gray-600">{spec}</span>
          </div>
          <p className={`${className} text-gray-900`}>{SAMPLE_TEXT}</p>
        </div>
      ))}
    </div>
  ),
};

export const BodyWeights: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-body-2 text-gray-600">
        Body는 기본 Regular이고, Medium은 font-medium을 붙여서 사용합니다.
      </p>
      <p className="text-body-2 text-gray-900">Regular (기본) · 스포카 한 산스 네오</p>
      <p className="text-body-2 font-medium text-gray-900">
        Medium (font-medium) · 스포카 한 산스 네오
      </p>
    </div>
  ),
};

export const LineHeightAndTracking: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-6">
      <p className="text-body-2 text-gray-600">
        행간 Auto(normal), 자간은 0이 기본. 화면 디자인에 따라 필요할 때만 덮어써 사용.
      </p>
      <div>
        <p className="text-label-2 text-gray-600">기본 (행간 Auto)</p>
        <p className="text-body-2 text-gray-900">
          여러 줄로 이어지는 본문입니다. 행간은 폰트의 기본값을 따릅니다. 여러 줄로 이어지는
          본문입니다.
        </p>
      </div>
      <div>
        <p className="text-label-2 text-gray-600">leading-[1.6] (행간 지정)</p>
        <p className="text-body-2 leading-[1.6] text-gray-900">
          여러 줄로 이어지는 본문입니다. 행간을 직접 지정했습니다. 여러 줄로 이어지는 본문입니다.
        </p>
      </div>
      <div>
        <p className="text-label-2 text-gray-600">tracking-tight-1 (자간 -1%)</p>
        <p className="text-title-1 tracking-tight-1 text-gray-900">자간을 줄인 제목 텍스트</p>
      </div>
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <p className="text-title-2 font-normal text-gray-900">Regular 400 · 스포카 한 산스 네오</p>
      <p className="text-title-2 font-medium text-gray-900">Medium 500 · 스포카 한 산스 네오</p>
      <p className="text-title-2 font-bold text-gray-900">Bold 700 · 스포카 한 산스 네오</p>
    </div>
  ),
};
