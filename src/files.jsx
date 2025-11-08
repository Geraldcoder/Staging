export const menuItems = [
  { id: 1, title: 'Home', link: '/' },
  { id: 2, title: 'Features', link: '/features' },
  { id: 3, title: 'About', link: '/about' },
  { id: 4, title: 'Pricing', link: '/pricing' },
  { id: 5, title: 'Contact', link: '/contact' },
]

export const featureItems = [
  {
    id: 1,
    title: 'Intelligent Automation',
    desc: 'DexBubble executes trades with precision and speed, leveraging advanced algorithms to capitalize on market opportunities 24/7',
  },
  {
    id: 2,
    title: 'Advanced Analytics',
    desc: 'DexBubble provides comprehensive realtime data and historical trend analysis, enabling t raders to make informed decisions and optimize their trading strategies.',
  },
  {
    id: 3,
    title: 'Multi-Platform Compatibility',
    desc: 'DexBubble supports multiple exchanges and markets, providing traders with flexibility and ensuring they can capitalize on opportunities across platforms.',
  },
  {
    id: 4,
    title: 'User-Friendly Interface',
    desc: 'With an intuitive design, DexBubble ensures that users can easily configure and customize trading strategies, making automated trading accessible to a broad audience.',
  },
  {
    id: 5,
    title: 'Risk Management',
    desc: `Prioritize your capital with DexBubble's advanced risk management tools. Set stop-loss limits, manage position sizes, and maintain a disciplined trading approach.`,
  },
  {
    id: 6,
    title: 'Security First',
    desc: 'DexBubble prioritizes security with robust encryption and authentication measures, safeguarding user accounts and sensitive information.',
  },
]

export const featurePageItems = [
  {
    id: 1,
    icon: <i class='fa-solid fa-gear text-4xl'></i>,
    title: 'Intelligent Automation',
    desc: `DexBubble executes trades with precision and speed, leveraging advanced algorithms to capitalize on market opportunities 24/7.`,
  },
  {
    id: 2,
    icon: <i class='fa-solid fa-face-smile text-4xl'></i>,
    title: 'User-Friendly Interface',
    desc: `With an intuitive design, DexBubble ensures that users can easily configure and customize trading strategies, making automated trading accessible to a broad audience.`,
  },
  {
    id: 3,
    icon: <i class='fa-solid fa-chart-simple text-4xl'></i>,
    title: 'Advanced Analytics',
    desc: `DexBubble provides comprehensive realtime data and historical trend analysis, enabling t raders to make informed decisions and optimize their trading strategies.`,
  },
  {
    id: 4,
    icon: <i class='fa-solid fa-flag text-4xl'></i>,
    title: 'Risk Management',
    desc: `Prioritize your capital with DexBubble's advanced risk management tools. Set stop-loss limits, manage position sizes, and maintain a disciplined trading approach.`,
  },
  {
    id: 5,
    icon: (
      <svg
        stroke='currentColor'
        fill='currentColor'
        stroke-width='0'
        viewBox='0 0 24 24'
        height='1em'
        width='1em'
        xmlns='http://www.w3.org/2000/svg'
        className='text-4xl'
      >
        <path fill='none' d='M0 0h24v24H0V0z'></path>
        <path d='M3 6h18V4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v-2H3V6zm10 6H9v1.78c-.61.55-1 1.33-1 2.22 0 .89.39 1.67 1 2.22V20h4v-1.78c.61-.55 1-1.34 1-2.22s-.39-1.67-1-2.22V12zm-2 5.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM22 8h-6c-.5 0-1 .5-1 1v10c0 .5.5 1 1 1h6c.5 0 1-.5 1-1V9c0-.5-.5-1-1-1zm-1 10h-4v-8h4v8z'></path>
      </svg>
    ),
    title: 'Multi-Platform Compatibility',
    desc: `DexBubble supports multiple exchanges and markets, providing traders with flexibility and ensuring they can capitalize on opportunities across platforms.`,
  },
  {
    id: 6,
    icon: <i class='fa-solid fa-shield-halved text-4xl'></i>,
    title: 'Security First',
    desc: `DexBubble prioritizes security with robust encryption and authentication measures, safeguarding user accounts and sensitive information.s`,
  },
]

export const categoryItems = [
  {
    id: 1,
    img: new URL('./assets/abt-1.png', import.meta.url).href,
    title: `User-Friendly Interface`,
    desc: `With an intuitive design, DexBubble ensures that users can easily configure and customize trading strategies, making automated trading accessible to a broad audience.`,
  },
  {
    id: 2,
    img: new URL('./assets/abt-2.png', import.meta.url).href,
    title: `Advanced Analytics`,
    desc: `DexBubble provides comprehensive realtime data and historical trend analysis, enabling t raders to make informed decisions and optimize their trading strategies.`,
  },
  {
    id: 3,
    img: new URL('./assets/abt-3.png', import.meta.url).href,
    title: `Risk Management`,
    desc: `Prioritize your capital with DexBubble's advanced risk management tools. Set stop-loss limits, manage position sizes, and maintain a disciplined trading approach.`,
  },
  {
    id: 4,
    img: new URL('./assets/abt-4.png', import.meta.url).href,
    title: `Multi-Platform Compatibility`,
    desc: `DexBubble supports multiple exchanges and markets, providing traders with flexibility and ensuring they can capitalize on opportunities across platforms.`,
  },
]

export const yearlyPlansMenu = [
  {
    id: 1,
    plan: 'Basic',
    price: { first: 171, second: 180 },
    details: [
      '$200 Maximum Trading Cap',
      '1 Maximum No of Trades',
      '1 Maximum No of Exchanges',
      'Premium: Trade Alerts, News Alerts',
    ],
  },
  {
    id: 2,
    plan: 'Advanced',
    price: { first: 456, second: 480 },
    details: [
      '$600 Maximum Trading Cap',
      '3 Maximum No of Trades',
      '3 Maximum No of Exchanges',
      'Premium: Alerts + Analytics',
    ],
  },
  {
    id: 3,
    plan: 'Basic',
    price: { first: 1140, second: 1200 },
    details: [
      'Unlimited Trading Cap',
      'Unlimited Trades',
      'All Exchanges Supported',
      'Premium: Alerts + Full Support',
    ],
  },
]

export const monthlyPlansMenu = [
  {
    id: 1,
    plan: 'Basic',
    price: 15,
    details: [
      '$200 Maximum Trading Cap',
      '1 Maximum No of Trades',
      '1 Maximum No of Exchanges',
      'Premium: Trade Alerts, News Alerts',
    ],
  },
  {
    id: 2,
    plan: 'Advanced',
    price: 40,
    details: [
      '$600 Maximum Trading Cap',
      '3 Maximum No of Trades',
      '3 Maximum No of Exchanges',
      'Premium: Alerts + Analytics',
    ],
  },
  {
    id: 3,
    plan: 'Basic',
    price: 100,
    details: [
      'Unlimited Trading Cap',
      'Unlimited Trades',
      'All Exchanges Supported',
      'Premium: Alerts + Full Support',
    ],
  },
]
export const faqs = [
  {
    question: 'What is Dexbubble?',
    answer:
      'Dexbubble is an automated trading platform that connects directly to your crypto wallet through secure API keys. Once connected, it executes trades remotely using intelligent trading strategies.',
  },
  {
    question: 'How do I connect my Bybit account to Dexbubble?',
    answer:
      'Simply log in to your Dexbubble dashboard, go to “Connect Exchange”, choose Bybit, and paste your API key and secret. Once verified, your account will be linked automatically',
  },
  {
    question: 'Is my crypto wallet safe with Dexbubble?',
    answer:
      'Yes. Dexbubble uses encrypted API key storage and only requests trade permissions, never withdrawal access — so your funds remain secure in your Bybit wallet.',
  },
  {
    question: 'What trading strategies does Dexbubble use?',
    answer:
      'Dexbubble uses data-driven algorithms optimized for the cypto markets including scalping, swing, and momentum-based strategies.',
  },
]

export const aboutItems = [
  {
    id: 1,
    text: 'Our journey began with a deep-seated frustration with the complexities of trading directly on exchanges. Constantly monitoring positions to turn a profit not only proved cumbersome but also emotionally draining, often leading to losses driven by irrational decision-making.',
  },
  {
    id: 2,
    text: 'This realization inspired us to create a solution: DexBubble, a reliable platform designed to simplify crypto trading while minimizing emotional influence. Our team is composed of passionate  traders and skilled technologists who share a common vision: to empower traders of all levels with the tools and resources they need to succeed in the crypto market.',
  },
  {
    id: 3,
    text: 'With DexBubble, we&apos;ve made it our goal to provide users with an intuitive and user-friendly platform that streamlines the trading process. Our platform is built on the principles of stability, reliability, and security, ensuring that traders can execute their strategies with confidence.',
  },
  {
    id: 4,
    text: 'At DexBubble, we believe in democratizing access to advanced trading technologies. Whether you&apos;re a seasoned trader looking to optimize your strategies or a newcomer seeking to enter the world of crypto trading, DexBubble is here to support you every step of the way.',
  },
  {
    id: 5,
    text: 'Join us on our journey to simplify and democratize cryptocurrency trading. With DexBubble, trading crypto has never been easier.',
  },
  {
    id: 6,
    text: 'Dexbubble - Empowering Traders, Simplifying Crypto Trading.',
  },
]

export const founderDets = [
  {
    id: 1,
    text: `Amb. Jacob Onyobi brings a wealth of experience to the table as an accomplished Founder in the information technology and services industry. With a robust background spanning over 15 years, he has established himself as a seasoned Entrepreneur and Blockchain expert, proficient in Management, Leadership, and crypto trading. Holding a Bachelor's degree in Computer Science, Amb. Jacob serves as the Founder and CEO of De Future Elite Technology (DFET).`,
  },
  {
    id: 2,
    text: `Throughout his career, Amb. Jacob has demonstrated a keen understanding of the transformative power of technology. Leading a team of 30 individuals, he has been at the forefront of driving innovation and leveraging technology for the betterment of society. Additionally, Amb. Onyobi serves as the Co-Founder of Utifi Finance, further solidifying his position as a key player in the technology and Crypto space.`,
  },
]
