import Image from 'next/image';
import * as React from 'react';

export function Logo(props: React.ComponentPropsWithoutRef<'img'>) {
  return (
    <Image
      src="/images/centered-logo.png"
      alt="Logo"
      width={100}
      height={100}
      {...props}
    />
  );
}
