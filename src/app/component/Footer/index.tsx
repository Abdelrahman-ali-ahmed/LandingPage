'use client';

import React from "react";
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="bg-background border-t border-border px-4 py-6 mt-auto">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-muted-foreground text-sm">
          {t('copyright')}
        </p>
      </div>
    </footer>
  );
}
