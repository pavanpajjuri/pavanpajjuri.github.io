import React from "react";
import icons from "../../assets/icons.json";

// Icon data is stored in src/assets/icons.json, copied from
// https://icon-sets.iconify.design, so the site needs no outside script.
export default function Icon({ name, style }) {
  const icon = icons[name];
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${icon.width} ${icon.height}`}
      height="1em"
      width={`${icon.width / icon.height}em`}
      style={style}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
