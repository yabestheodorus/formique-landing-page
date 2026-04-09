const HamburgerIcon = ({ size = 24, color = "currentColor" }) => {
  return (<svg width={size} height={size} viewBox={`0 0 24 24`} fill={color} xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_4418_3746)">
      <path d="M3 7H21" stroke={color} stroke-width="1.5" stroke-linecap="round" />
      <path d="M9.49023 12H21.0002" stroke={color} stroke-width="1.5" stroke-linecap="round" />
      <path d="M3 12H5.99" stroke={color} stroke-width="1.5" stroke-linecap="round" />
      <path d="M3 17H21" stroke={color} stroke-width="1.5" stroke-linecap="round" />
    </g>
    <defs>
      <clipPath id="clip0_4418_3746">
        <rect width="24" height="24" fill={color} />
      </clipPath>
    </defs>
  </svg>);
};

export default HamburgerIcon