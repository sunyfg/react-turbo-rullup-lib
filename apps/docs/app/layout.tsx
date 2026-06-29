import { Layout, Navbar } from 'nextra-theme-docs';
import { Head } from 'nextra/components';
import { getPageMap } from 'nextra/page-map';
import { Logo } from '../components/Logo';
import '@sunyfg/ui/styles.css';
import './globals.css';

export default async function RootLayout({ children }) {
  const pageMap = await getPageMap();
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <Head color={{ hue: 200, saturation: 50 }}>
        <meta name="description" content="@sunyfg/ui - React 组件库" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <body>
        <Layout
          navbar={
            <Navbar
              logo={<Logo />}
              projectLink="https://github.com/user/react-turbo-rollup-lib"
            />
          }
          pageMap={pageMap}
          docsRepositoryBase="https://github.com/user/react-turbo-rollup-lib/tree/main/apps/docs"
          editLink="在 GitHub 上编辑此页"
          feedback={{
            content: '有问题？反馈给我们 →',
          }}
        >
          {children}
        </Layout>
      </body>
    </html>
  );
}
