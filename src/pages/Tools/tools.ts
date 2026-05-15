import ImageConverterIcon from '../../assets/icons/Image_Converter.png';
import QRCodeToolIcon from '../../assets/icons/QRCode_Tool.png';

export interface Tool {
  id: string;
  name: string;
  title: string;
  desc: string;
  icon: string;
  iconSrc?: string;
  category: '热门' | '文档排版' | '媒体处理' | '数据转换' | '趣味测试';
}

export const tools: Tool[] = [
  {
    id: 'ai-to-word',
    name: 'AI 转 Word',
    title: 'AI 转 Word',
    desc: '粘贴 AI 生成的 JSON，秒变标准排版 Word 文档。',
    icon: '🤖',
    category: '热门',
  },
  {
    id: 'word-clean',
    name: 'Word 净化',
    title: 'Word 净化',
    desc: '一键清除文档多余空行、空格，全半角符号一键校对。',
    icon: '📄',
    category: '热门',
  },
  {
    id: 'ai-risk-scan',
    name: 'AI 风险审计',
    title: 'AI 风险审计',
    desc: '本地 AI 扫描违禁词与隐私风险，支持离线处理。',
    icon: '🛡️',
    category: '文档排版',
  },
  {
    id: 'md-to-wechat',
    name: '公众号排版',
    title: '公众号排版',
    desc: 'Markdown 一键转公众号美化样式，运营发文更省心。',
    icon: '📝',
    category: '文档排版',
  },
  {
    id: 'img-webp',
    name: '图片转换',
    title: '图片格式转换',
    desc: '上传图片后可裁剪、压缩，并在 JPG、PNG、WebP 之间转换。',
    icon: '🖼️',
    iconSrc: ImageConverterIcon,
    category: '媒体处理',
  },
  {
    id: 'id-photo',
    name: '证件照助手',
    title: '证件照换底',
    desc: '本地 AI 自动抠图换色，隐私安全，办公证件照急救。',
    icon: '👤',
    category: '媒体处理',
  },
  {
    id: 'doc-diff',
    name: 'JSON 对比',
    title: 'JSON 格式化对比',
    desc: '格式化 JSON，并支持双输入自动对比字段、类型和值差异。',
    icon: '{}',
    category: '数据转换',
  },
  {
    id: 'excel-json',
    name: '数据互转',
    title: '数据互转',
    desc: 'Excel 与 JSON/CSV 互转，让数据在表格与代码间流动。',
    icon: '📊',
    category: '数据转换',
  },
  {
    id: 'qr-code',
    name: '二维码',
    title: '二维码',
    desc: '生成与解析二维码，支持自定义 Logo 和样式。',
    icon: '▦',
    iconSrc: QRCodeToolIcon,
    category: '数据转换',
  },
  {
    id: 'travel-personality',
    name: '旅行性格',
    title: '旅行性格测试',
    desc: '用几道题了解你的旅行偏好与出行风格。',
    icon: '✈️',
    category: '趣味测试',
  },
];

export const categories = ['热门', '文档排版', '媒体处理', '数据转换', '趣味测试'] as const;
