import { ImageResponse } from 'next/og';
import { PRODUCTS, getProduct } from '@/data/products';

// 1200x630 PNG share cards. Social networks (Facebook, LinkedIn, WhatsApp, X)
// do not render SVG og:images, and the logo alone is too small for a card.
export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ slug: 'default' }, ...PRODUCTS.map((p) => ({ slug: p.slug }))];
}

const SIZE = { width: 1200, height: 630 };

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);

  const eyebrow = product ? `A Dedic Infotech product · ${product.category}` : 'Tirunelveli · India · Worldwide';
  const title = product ? product.name : 'Dedic Infotech';
  const subtitle = product
    ? product.tagline
    : 'Websites, apps, custom software and AI products';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0f172a 0%, #0b2a4a 55%, #0170c4 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#0170c4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            D
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>Dedic Infotech</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 26, color: '#7cc4ff', textTransform: 'uppercase', letterSpacing: 4 }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: product ? 104 : 96, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
            {title}
          </div>
          <div style={{ fontSize: 40, color: '#cbd5e1', lineHeight: 1.25, maxWidth: 980 }}>{subtitle}</div>
        </div>

        <div style={{ display: 'flex', fontSize: 26, color: '#94a3b8' }}>
          {product ? `dedicinfotech.com/products/${product.slug}` : 'dedicinfotech.com'}
        </div>
      </div>
    ),
    SIZE,
  );
}
