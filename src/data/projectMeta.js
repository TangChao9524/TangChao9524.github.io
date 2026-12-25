// Project-level facts that are not part of the design case itself.
// Keep these explicit so the portfolio can show project nature without
// burying it in marketing copy.
export const projectMeta = {
  'e-bike': { type: '商业项目' },
  'pet-supplies': { type: '商业项目' },
  'car-fridge': { type: '商业项目' },
  'dewu-mooncake': { type: '商业项目' },
  'xiaomi-gift': { type: '商业项目' },
  'hema-newyear': { type: '商业项目' },
  newbike: { type: '商业项目' },
  'guangzhou-bus': { type: '商业项目' },
  'home-lighting': { type: '商业项目' },
  furniture: { type: '商业项目' },
  'kids-growth': { type: '商业项目' },
  bloomix: { type: '概念提案' },
  'tianrun-milk': { type: '商业项目' },
  uruee: { type: '商业项目' },
  'funny-art': { type: '商业项目' },
  'zigong-ip': { type: '商业项目' },
  'anlovie-parfums': { type: '商业项目' },
  'shenzhen-court': { type: '商业项目' },
}

export const getProjectType = (slug) => projectMeta[slug]?.type || '项目展示'
