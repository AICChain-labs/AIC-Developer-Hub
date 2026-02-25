

export type Language = 'en' | 'zh' | 'ar';

export const translations = {
  en: {
    nav: {
      developerDocs: 'Developer Docs',
      blockExplorer: 'Block Explorer',
      mainnetScan: 'Mainnet Scan',
      testnetScan: 'Testnet Scan',
      addChain: 'Add Chain',
      mainnet: 'Mainnet',
      testnet: 'Testnet',
      faucet: 'Faucet',
      brandAssets: 'Brand Assets',
      home: 'Home',
    },
    devHub: {
      hero: {
        title: 'AIC Developer Hub',
        subtitle: 'Everything you need to build, test, and deploy on the AIC Chain ecosystem.',
        cta: 'Start Building',
      },
      cards: {
        docs: {
          title: 'Documentation',
          desc: 'Explore the technical overview, tutorials, and API references.',
        },
        faucet: {
          title: 'Testnet Faucet',
          desc: 'Get tAIC tokens to fund your smart contract testing and transactions.',
        },
        explorer: {
          title: 'Block Explorer',
          desc: 'View transactions, contracts, and blocks in real-time across our networks.',
        },
        network: {
          title: 'Network Config',
          desc: 'Add AIC Chain Mainnet or Testnet directly to your Web3 Wallet.',
        },
      },
      status: {
        title: 'Network Pulse',
        mainnet: 'Mainnet',
        testnet: 'Testnet',
        operational: 'Operational',
        tps: 'Peak TPS',
        validators: 'Peak Validators',
      },
      features: {
        addToWallet: 'Add to Wallet',
        copyCode: 'Copy',
        copied: 'Copied!',
        quickStart: 'Quick Start',
        terminalTip: 'Terminal command to scaffold an AIC dApp',
      }
    },
    brandAssets: {
      hero: {
        tag: 'Brand Identity v1.0',
        title1: 'Defining the ',
        title2: 'Digital Sovereign',
        title3: ' Standard.',
        subtitle: 'The AIC (Abu Dhabi) brand visual system aims to connect the physical world\'s "Black Gold" with the computational future of the digital economy.',
      },
      logos: {
        title: 'Logo Assets',
        onDark: 'On Dark',
        onLight: 'On Light',
        primaryLight: 'Primary Light',
        primaryDark: 'Primary Dark',
        safeAreaTitle: 'Logo Composition & Safe Area',
        safeAreaDesc: 'The logo consists of three core parts:',
        partA: 'The Peak (A): Represents Alpha and the initials of Abu Dhabi, symbolizing top-level design and height.',
        partI: 'The Drill/Compute Core (I): Symbolizes an oil rig and a data center\'s core compute pillar, reflecting "mining value downwards, building the future upwards".',
        partC: 'The Foundation (C): Solid base and connector, representing Compute and Chain.',
      },
      colors: {
        title: 'Color Palette',
        gold: { title: 'Sovereign Gold', desc: 'Wealth, energy reserves, Abu Dhabi royal color.' },
        crude: { title: 'Deep Crude', desc: 'Crude oil, depth, high-end financial texture.' },
        white: { title: 'Pure White', desc: 'Clarity, transparency, compliance.' },
      },
      philosophy: {
        title: 'Design Narrative',
        desc: 'The AIC design language is built on the "Dual-Engine" narrative. We combine the heaviness of physical industry with the lightness of digital code.',
        energy: 'Energy Anchoring',
        energyDesc: 'Stability & Real Value',
        compute: 'Sovereign Compute',
        computeDesc: 'Speed & Intelligence',
        geo: { title: '01. Geometry', desc: 'Use triangles (the most stable structure) and vertical lines. Avoid overly rounded shapes to convey the rigor of a financial-grade settlement layer.' },
        tex: { title: '02. Texture', desc: 'Incorporate noise, grid, and golden fluid textures. Symbolizing the flow of oil and the transmission of data.' },
        typ: { title: '03. Typography', desc: 'Space Grotesk or Inter fonts are used for high readability across platforms.' }
      },
      seal: {
        title: 'RWA Asset Verification Seal',
        subtitle: 'A digital twin certificate seal used for all real-world assets (oil, gas, compute clusters) verified by the AIC Protocol.',
        specs: {
          title: 'Design Specs',
          svg: 'Dynamic SVG: The outer ring text must slowly rotate clockwise, symbolizing the blockchain\'s continuous block generation and verification.',
          metaphor: 'Visual Metaphor: The central shield symbolizes security auditing, and the internal hash represents on-chain uniqueness.',
          color: 'Color Usage: Only use AIC Gold (#E5C768) and translucent black. Do not use noisy colors to ensure authority.'
        },
        copy: 'Copy Element'
      }
    },

    footer: {
      rights: 'All rights reserved.',
      docs: 'Docs',
      explorer: 'Explorer',
      github: 'GitHub',
      twitter: 'Twitter',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service'
    },
    legal: {
      privacy: {
        title: 'Privacy Policy',
        lastUpdated: 'Last Updated: February 2026',
        sections: [
          {
            heading: '1. The Public Ledger (No Privacy on Chain)',
            body: 'AIC is a public, decentralized Layer 1 blockchain. Please be aware that ALL transactions executed on the AIC network are permanently recorded on a public ledger. Information such as your wallet address, transaction amount, token holdings, and smart contract interactions are visible to anyone in the world. This data cannot be hidden, encrypted, or removed by the Foundation.'
          },
          {
            heading: '2. Immutability & Data Deletion',
            body: 'Due to the immutable nature of blockchain technology, once data is written to the AIC blockchain, it cannot be altered or deleted. We cannot comply with requests to delete data ("Right to be Forgotten") regarding on-chain transactions, as doing so is technically impossible without compromising the integrity of the entire global network.'
          },
          {
            heading: '3. Personal Data & KYC',
            body: 'The AIC Protocol itself does not collect personal names, addresses, or phone numbers. However, specific RWA (Real World Asset) issuers or dApps built on AIC may require Know Your Customer (KYC) compliance. In these cases, your personal data is collected by the third-party issuer or provider, not the AIC Foundation. We recommend reviewing the privacy policies of any third-party services you interact with.'
          },
          {
            heading: '4. Pseudonymity',
            body: 'Your usage of the blockchain is pseudonymous, linked only to your wallet address. However, if you voluntarily publish your wallet address in connection with your real identity on social media or other platforms, your transaction history can be linked to you. You are responsible for maintaining your own privacy.'
          },
          {
            heading: '5. Node Operators & Decentralization',
            body: 'The AIC network is composed of independent validator nodes distributed globally. When you broadcast a transaction, your IP address and transaction data may be visible to these nodes to process the request. The Foundation does not control these independent nodes.'
          }
        ]
      },
      terms: {
        title: 'Terms of Service',
        lastUpdated: 'Last Updated: February 2026',
        intro: 'IMPORTANT: AIC is a decentralized, permissionless public blockchain (Layer 1). The Foundation provides open-source software but does not control the network. Please read these terms carefully.',
        sections: [
          {
            heading: '1. Acceptance of Terms',
            body: 'By accessing or using the AIC network, nodes, or related services, you agree to be bound by these Terms. If you disagree with any part of the terms, you must not access the Service.'
          },
          {
            heading: '2. Decentralized Nature of the Service',
            body: 'AIC is a decentralized public blockchain. The "Service" primarily consists of open-source software that enables you to interact with the AIC network. The Foundation, developers, and contributors DO NOT control the network, DO NOT validate transactions (except as independent validators), and DO NOT have the power to reverse transactions or recover funds.'
          },
          {
            heading: '3. No Custody / Non-Custodial',
            body: 'AIC is a non-custodial protocol. We do not hold, store, or have access to your private keys or assets. You are solely responsible for the custody of your cryptographic keys. If you lose your keys, you lose access to your funds permanently. We cannot help you recover them.'
          },
          {
            heading: '4. Smart Contracts & RWA Risks',
            body: 'You acknowledge that smart contracts are experimental technology. While AIC facilitates RWA (Real World Assets) tokenization, the digital token is merely a representation. The Foundation is not responsible for the physical existence, condition, or custody of the underlying real-world assets managed by third-party issuers.'
          },
          {
            heading: '5. Limitation of Liability',
            body: 'TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE FOUNDATION, DEVELOPERS, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM (A) YOUR ACCESS TO OR USE OF THE DECENTRALIZED NETWORK; (B) ANY BUGS, VIRUSES, OR TROJAN HORSES; (C) ANY UNAUTHORIZED ACCESS TO YOUR WALLET.'
          },
          {
            heading: '6. No Financial Advice',
            body: 'Nothing on the AIC website or in the Docs constitutes financial, investment, or legal advice. You are responsible for your own investment decisions and compliance with local laws.'
          }
        ]
      }
    }
  },
  zh: {
    nav: {
      developerDocs: '开发者文档',
      blockExplorer: '区块浏览器',
      mainnetScan: '主网浏览器',
      testnetScan: '测试网浏览器',
      addChain: '添加链',
      mainnet: '主网',
      testnet: '测试网',
      faucet: '测试网水龙头',
      brandAssets: '品牌资产',
      home: '首页',
    },
    devHub: {
      hero: {
        title: 'AIC 开发者中心',
        subtitle: '构建、测试和部署在 AIC 链上所需的一切核心资源和工具。',
        cta: '开始构建',
      },
      cards: {
        docs: {
          title: '官方文档',
          desc: '探索技术概览、开发者指南和 API 参考。',
        },
        faucet: {
          title: '测试网水龙头',
          desc: '领取 tAIC 测试代币，用于资助您的测试交易与智能合约交互。',
        },
        explorer: {
          title: '区块浏览器',
          desc: '实时查看跨网络的所有区块、交易以及智能合约执行。',
        },
        network: {
          title: '网络配置',
          desc: '一键将 AIC 主网或测试网配置信息添加到您的 Web3 钱包。',
        },
      },
      status: {
        title: '网络心跳',
        mainnet: '主网',
        testnet: '测试网',
        operational: '运行正常',
        tps: '峰值 TPS',
        validators: '峰值验证节点',
      },
      features: {
        addToWallet: '添加至钱包',
        copyCode: '复制',
        copied: '已复制！',
        quickStart: '快速构建',
        terminalTip: '一键生成 AIC dApp 初始模板',
      }
    },

    footer: {
      rights: '版权所有。',
      docs: 'Docs',
      explorer: '区块浏览器',
      github: 'GitHub',
      twitter: 'Twitter',
      privacy: '隐私政策',
      terms: '服务条款'
    },
    legal: {
      privacy: {
        title: '隐私政策',
        lastUpdated: '最后更新：2026年2月',
        sections: [
          {
            heading: '1. 公共账本 (链上无隐私)',
            body: 'AIC 是一个公开、去中心化的 Layer 1 区块链。请注意，在 AIC 网络上执行的所有交易都将被永久记录在公共账本上。您的钱包地址、交易金额、代币持有量和智能合约交互等信息对全球任何人可见。这些数据无法被基金会隐藏、加密或移除。'
          },
          {
            heading: '2. 不可篡改性与数据删除',
            body: '由于区块链技术的不可篡改特性，一旦数据写入 AIC 区块链，就无法更改或删除。对于链上交易数据，我们无法遵守删除数据（“被遗忘权”）的请求，因为在技术上这样做会破坏整个全球网络的完整性。'
          },
          {
            heading: '3. 个人数据与 KYC',
            body: 'AIC 协议本身不收集个人姓名、地址或电话号码。但是，AIC 上特定的 RWA（现实世界资产）发行方或 dApp 可能需要 KYC（了解您的客户）合规。在这种情况下，您的个人数据由第三方发行方或提供商收集，而不是 AIC 基金会。我们建议您阅读您交互的任何第三方服务的隐私政策。'
          },
          {
            heading: '4. 假名性',
            body: '您对区块链的使用是假名的，仅与您的钱包地址相关联。但是，如果您在社交媒体或其他平台上自愿将您的钱包地址与您的真实身份相关联，您的交易历史可能会与您关联。您有责任维护自己的隐私。'
          },
          {
            heading: '5. 节点运营商与去中心化',
            body: 'AIC 网络由分布在全球的独立验证节点组成。当您广播交易时，您的 IP 地址和交易数据可能会对此类节点可见以处理请求。基金会不控制这些独立节点。'
          }
        ]
      },
      terms: {
        title: '服务条款',
        lastUpdated: '最后更新：2026年2月',
        intro: '重要提示：AIC 是一个去中心化、无许可的公有链（Layer 1）。基金会仅提供开源软件，并不控制网络。使用本服务即表示您已阅读并接受本公有链免责声明。',
        sections: [
          {
            heading: '1. 条款接受',
            body: '通过访问或使用 AIC 网络、节点或相关服务，您同意受这些条款的约束。如果您不同意条款的任何部分，则您不得访问本服务。'
          },
          {
            heading: '2. 服务的去中心化性质',
            body: 'AIC 是一个去中心化的公有链网络。“服务”主要指使您能够与 AIC 网络交互的开源软件。基金会、开发人员和贡献者不控制网络运行，不验证交易（除非作为独立的验证者），并且没有权力撤销交易或恢复资金。网络由全球独立的验证节点共同维护。'
          },
          {
            heading: '3. 非托管性质 (Non-Custodial)',
            body: 'AIC 是非托管协议。我们不持有、存储或访问您的私钥或资产。您对您的加密密钥的保管承担全部责任。如果您丢失了私钥，您将永久失去对资金的访问权限。我们无法帮助您找回它们。'
          },
          {
            heading: '4. 智能合约与 RWA 风险',
            body: '您承认智能合约属于实验性技术，可能存在漏洞。虽然 AIC 促进了 RWA（现实世界资产）的代币化，但链上代币仅代表数字权益。基金会不对由第三方发行商管理的底层实物资产的物理存在、状况或保管负责。'
          },
          {
            heading: '5. 责任限制与免责',
            body: '在法律允许的最大范围内，基金会、开发人员及其关联公司不对任何间接、偶然、特殊、后果性或惩罚性损害承担责任，包括但不限于因以下原因导致的利润、收入、数据或资金损失：(A) 您使用去中心化网络；(B) 协议代码中的任何错误、漏洞或黑客攻击；(C) 对您钱包的任何未经授权的访问。本服务按“原样”提供，不包含任何明示或暗示的保证。'
          },
          {
            heading: '6. 非金融建议',
            body: 'AIC 网站、Docs 或相关文档中的任何内容均不构成金融、投资或法律建议。您应自行负责您的投资决策，并遵守您所在司法管辖区的法律法规。'
          }
        ]
      }
    },
    brandAssets: {
      hero: {
        tag: 'Brand Identity v1.0',
        title1: '定义',
        title2: '数字主权',
        title3: '的标准。',
        subtitle: 'AIC (Abu Dhabi) 品牌视觉系统旨在连接实体世界的“黑金”与数字经济的算力未来。',
      },
      logos: {
        title: 'Logo 资产',
        onDark: '适用于深色',
        onLight: '适用于浅色',
        primaryLight: '主标志 (深色背景)',
        primaryDark: '主标志 (浅色背景)',
        safeAreaTitle: 'Logo 构成与安全区域',
        safeAreaDesc: 'Logo 由三个核心部分组成：',
        partA: '顶峰 (A): 代表阿尔法 (Alpha) 与阿布扎比 (Abu Dhabi) 的首字母，象征顶层设计与高度。',
        partI: '钻井/算力核心 (I): 中央垂直结构象征石油钻井平台，同时也是数据中心的核心算力柱，体现“向下挖掘价值，向上构建未来”的理念。',
        partC: '基座 (C): 坚实的底座与连接器，代表 Compute (算力) 与 Chain (区块链)。',
      },
      colors: {
        title: '色彩调色板',
        gold: { title: '主权金 (Sovereign Gold)', desc: '财富、能源储备、阿布扎比色彩' },
        crude: { title: '深邃原油 (Deep Crude)', desc: '原油、深邃、高端金融质感' },
        white: { title: '纯净白 (Pure White)', desc: '清晰、透明度、合规' },
      },
      philosophy: {
        title: '设计叙事',
        desc: 'AIC 的设计语言建立在 "Dual-Engine"（双引擎）叙事之上。我们将实体工业的厚重感与数字代码的轻盈感结合。',
        energy: '能源锚定',
        energyDesc: '稳定性与真实价值',
        compute: '主权算力',
        computeDesc: '速度与智能',
        geo: { title: '01. 几何结构', desc: '使用三角形（最稳固的结构）和垂直线条。避免过度圆润的形状，以传达金融级结算层的严谨性。' },
        tex: { title: '02. 纹理质感', desc: '设计中融入噪点、网格和金色流体质感。象征着石油的流动与数据的传输流。' },
        typ: { title: '03. 字体排版', desc: '标题使用无衬线结构设计，带有技术怪诞风格的样式，保证跨平台的高可读性。' }
      },
      seal: {
        title: 'RWA 资产认证印章',
        subtitle: '用于所有经过 AIC 协议认证的现实世界资产（石油、天然气、算力集群）的数字孪生证书印章。',
        specs: {
          title: '设计规范',
          svg: '动态效果: 外圈文字必须顺时针缓慢旋转，象征区块链的持续出块与验证。',
          metaphor: '视觉隐喻: 中心盾牌象征安全审计，内部哈希值代表链上唯一性。',
          color: '色彩使用: 仅使用主权金与半透明黑，不使用杂色，确保权威感。'
        },
        copy: '复制代码'
      }
    }
  },
  ar: {
    nav: {
      developerDocs: 'Developer Docs',
      blockExplorer: 'Block Explorer',
      mainnetScan: 'Mainnet Scan',
      testnetScan: 'Testnet Scan',
      addChain: 'أضف شبكة',
      mainnet: 'Mainnet',
      testnet: 'Testnet',
      faucet: 'Faucet',
      brandAssets: 'Brand Assets',
      home: 'الرئيسية',
    },
    devHub: {
      hero: {
        title: 'مركز مطوري AIC',
        subtitle: 'كل ما تحتاجه للبناء والاختبار والنشر على النظام البيئي لسلسلة AIC.',
        cta: 'ابدأ البناء',
      },
      cards: {
        docs: {
          title: 'الوثائق',
          desc: 'استكشف النظرة العامة الفنية والبرامج التعليمية ومراجع API.',
        },
        faucet: {
          title: 'صنبور شبكة الاختبار',
          desc: 'احصل على رموز tAIC لشبكة الاختبار لتمويل اختبار العقود الذكية الخاصة بك.',
        },
        explorer: {
          title: 'مستكشف الكتل',
          desc: 'عرض المعاملات والعقود والكتل في الوقت الفعلي عبر شبكاتنا.',
        },
        network: {
          title: 'تكوين الشبكة',
          desc: 'أضف شبكة AIC الرئيسية أو شبكة الاختبار مباشرة إلى محفظتك.',
        },
      },
      status: {
        title: 'نبض الشبكة',
        mainnet: 'الشبكة الرئيسية',
        testnet: 'شبكة الاختبار',
        operational: 'تعمل',
        tps: 'ذروة TPS',
        validators: 'ذروة عقد التحقق',
      },
      features: {
        addToWallet: 'أضف إلى المحفظة',
        copyCode: 'نسخ',
        copied: 'تم النسخ!',
        quickStart: 'البدء السريع',
        terminalTip: 'أمر المحطة الطرفية لإنشاء تطبيق AIC لامركزي',
      }
    },
    brandAssets: {
      hero: {
        tag: 'Brand Identity v1.0',
        title1: 'تحديد معيار ',
        title2: 'السيادة الرقمية',
        title3: '.',
        subtitle: 'يهدف نظام العلامة التجارية البصرية لـ AIC (أبوظبي) إلى ربط "الذهب الأسود" في العالم المادي بمستقبل الحوسبة في الاقتصاد الرقمي.',
      },
      logos: {
        title: 'أصول الشعار',
        onDark: 'على الظلام',
        onLight: 'على الضوء',
        primaryLight: 'الأساسي الفاتح',
        primaryDark: 'الأساسي الداكن',
        safeAreaTitle: 'تكوين الشعار والمنطقة الآمنة',
        safeAreaDesc: 'يتكون الشعار من ثلاثة أجزاء أساسية:',
        partA: 'القمة (A): يمثل ألفا والأحرف الأولى من أبوظبي، مما يرمز إلى التصميم والارتفاع رفيع المستوى.',
        partI: 'الحفر / جوهر الحوسبة (I): يرمز إلى جهاز حفر النفط وعمود الحوسبة الأساسي لمركز البيانات.',
        partC: 'المؤسسة (C): قاعدة صلبة وموصل، تمثل الحوسبة والسلسلة.',
      },
      colors: {
        title: 'لوحة الألوان',
        gold: { title: 'الذهب السيادي', desc: 'الثروة، واحتياطيات الطاقة، واللون الملكي لأبوظبي.' },
        crude: { title: 'الخام العميق', desc: 'النفط الخام، والعمق، والنسيج المالي الراقي.' },
        white: { title: 'أبيض نقي', desc: 'الوضوح، والشفافية، والامتثال.' },
      },
      philosophy: {
        title: 'السرد التصميمي',
        desc: 'لغة تصميم AIC مبنية على سرد "المحرك المزدوج". نحن نجمع بين ثقل الصناعة المادية وخفة الكود الرقمي.',
        energy: 'تثبيت الطاقة',
        energyDesc: 'الاستقرار والقيمة الحقيقية',
        compute: 'الحوسبة السيادية',
        computeDesc: 'السرعة والذكاء',
        geo: { title: '01. الهندسة', desc: 'استخدم المثلثات والخطوط العمودية. تجنب الأشكال المستديرة بشكل مفرط لنقل صرامة طبقة التسوية المالية.' },
        tex: { title: '02. الملمس', desc: 'دمج الضوضاء، والشبكة، والأنسجة السائلة الذهبية. يرمز إلى تدفق النفط ونقل البيانات.' },
        typ: { title: '03. الطباعة', desc: 'يتم استخدام الخطوط لسهولة القراءة العالية عبر المنصات.' }
      },
      seal: {
        title: 'ختم التحقق من أصول RWA',
        subtitle: 'ختم شهادة التوأم الرقمي المستخدم لجميع الأصول في العالم الحقيقي التي تم التحقق منها بواسطة بروتوكول AIC.',
        specs: {
          title: 'مواصفات التصميم',
          svg: 'SVG الديناميكي: يجب أن يدور نص الحلقة الخارجية ببطء في اتجاه عقارب الساعة.',
          metaphor: 'الاستعارة المرئية: يرمز الدرع المركزي إلى التدقيق الأمني، ويمثل التجزئة الداخلية التفرد على السلسلة.',
          color: 'استخدام اللون: استخدم فقط AIC ذهبي وأسود نصف شفاف.'
        },
        copy: 'نسخ العنصر'
      }
    },

    footer: {
      rights: 'جميع الحقوق محفوظة.',
      docs: 'Docs',
      explorer: 'المستكشف',
      github: 'جيت هب',
      twitter: 'تويتر',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة'
    },
    legal: {
      privacy: {
        title: 'سياسة الخصوصية',
        lastUpdated: 'آخر تحديث: فبراير 2026',
        sections: [
          {
            heading: '1. دفتر الأستاذ العام (لا توجد خصوصية على السلسلة)',
            body: 'AIC هي بلوكشين عام ولامركزي من الطبقة 1. يرجى العلم أن جميع المعاملات المنفذة على شبكة AIC مسجلة بشكل دائم في دفتر أستاذ عام. معلومات مثل عنوان محفظتك ومبلغ المعاملة ومقتنيات الرمز المميز وتفاعلات العقد الذكي مرئية لأي شخص في العالم. لا يمكن للمؤسسة إخفاء هذه البيانات أو تشفيرها أو إزالتها.'
          },
          {
            heading: '2. الثبات وحذف البيانات',
            body: 'نظرًا للطبيعة غير القابلة للتغيير لتقنية blockchain ، بمجرد كتابة البيانات إلى AIC blockchain ، لا يمكن تغييرها أو حذفها. لا يمكننا الامتثال لطلبات حذف البيانات ("الحق في النسيان") فيما يتعلق بالبيانات الموجودة على السلسلة ، لأن القيام بذلك أمر مستحيل تقنيًا دون المساس بسلامة الشبكة العالمية بأكملها.'
          },
          {
            heading: '3. البيانات الشخصية و KYC',
            body: 'بروتوكول AIC نفسه لا يجمع الأسماء الشخصية أو العناوين أو أرقام الهواتف. ومع ذلك ، قد يتطلب مصدرو RWA (أصول العالم الحقيقي) أو التطبيقات اللامركزية (dApps) المبنية على AIC الامتثال لـ KYC (اعرف عميلك). في هذه الحالات ، يتم جمع بياناتك الشخصية من قبل المصدر أو المزود التابع لجهة خارجية ، وليس مؤسسة AIC. نوصي بمراجعة سياسات الخصوصية لأي خدمات تابعة لجهات خارجية تتفاعل معها.'
          },
          {
            heading: '4. الأسماء المستعارة',
            body: 'استخدامك لـ blockchain هو اسم مستعار ، ويرتبط فقط بعنوان محفظتك. ومع ذلك ، إذا قمت طواعية بنشر عنوان محفظتك فيما يتعلق بهويتك الحقيقية على وسائل التواصل الاجتماعي أو منصات أخرى ، فيمكن ربط سجل معاملاتك بك. أنت مسؤول عن الحفاظ على خصوصيتك.'
          },
          {
            heading: '5. مشغلي العقد واللامركزية',
            body: 'تتكون شبكة AIC من عقد تحقق مستقلة موزعة عالميًا. عند بث معاملة ، قد يكون عنوان IP الخاص بك وبيانات المعاملة مرئية لهذه العقد لمعالجة الطلب. لا تتحكم المؤسسة في هذه العقد المستقلة.'
          }
        ]
      },
      terms: {
        title: 'شروط الخدمة',
        lastUpdated: 'آخر تحديث: فبراير 2026',
        intro: 'هام: AIC هي سلسلة كتل عامة لامركزية وغير مصرح بها (الطبقة 1). توفر المؤسسة برامج مفتوحة المصدر ولكنها لا تتحكم في الشبكة. يرجى قراءة هذه الشروط بعناية.',
        sections: [
          {
            heading: '1. قبول الشروط',
            body: 'من خلال الوصول إلى شبكة AIC أو العقد أو الخدمات ذات الصلة أو استخدامها ، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على أي جزء من الشروط ، فلا يجوز لك الوصول إلى الخدمة.'
          },
          {
            heading: '2. الطبيعة اللامركزية للخدمة',
            body: 'AIC عبارة عن بلوكشين عام لامركزي. تتكون "الخدمة" بشكل أساسي من برمجيات مفتوحة المصدر تمكنك من التفاعل مع شبكة AIC. المؤسسة والمطورون والمساهمون لا يتحكمون في الشبكة ، و لا يقومون بالتحقق من المعاملات (إلا كمدققين مستقلين) ، و ليس لديهم القوة لعكس المعاملات أو استرداد الأموال.'
          },
          {
            heading: '3. عدم الاحتجاز / غير الحراسة',
            body: 'AIC هو بروتوكول غير احتجازي. نحن لا نحتفظ أو نخزن أو نمتلك إمكانية الوصول إلى مفاتيحك الخاصة أو أصولك. أنت وحدك المسؤول عن حفظ مفاتيح التشفير الخاصة بك. إذا فقدت مفاتيحك ، فستفقد الوصول إلى أموالك بشكل دائم. لا يمكننا مساعدتك في استعادتها.'
          },
          {
            heading: '4. العقود الذكية ومخاطر RWA',
            body: 'أنت تقر بأن العقود الذكية هي تقنية تجريبية. بينما تسهل AIC ترميز RWA (أصول العالم الحقيقي) ، فإن الرمز الرقمي هو مجرد تمثيل. المؤسسة ليست مسؤولة عن الوجود المادي أو الحالة أو الحراسة للأصول الواقعية الأساسية التي يديرها مصدرو الطرف الثالث.'
          },
          {
            heading: '5. حدود المسؤولية',
            body: 'إلى أقصى حد يسمح به القانون ، لا تتحمل المؤسسة والمطورون والشركات التابعة أي مسؤولية عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية ، أو أي خسارة في الأرباح أو الإيرادات ، سواء تكبدتها بشكل مباشر أو غير مباشر ، أو أي فقدان للبيانات أو الاستخدام أو الشهرة أو الخسائر غير الملموسة الأخرى ، الناتجة عن (أ) وصولك إلى الشبكة اللامركزية أو استخدامها ؛ (ب) أي أخطاء أو فيروسات أو برامج ضارة في كود البروتوكول ؛ (ج) أي وصول غير مصرح به إلى محفظتك.'
          },
          {
            heading: '6. لا توجد نصيحة مالية',
            body: 'لا يشكل أي شيء على موقع AIC الإلكتروني أو في Docs نصيحة مالية أو استثمارية أو قانونية. أنت مسؤول عن قراراتك الاستثمارية والامتثال للقوانين المحلية.'
          }
        ]
      }
    }
  },
};
