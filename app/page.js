'use client';

import { useState } from 'react';
import styled from 'styled-components';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Button from './components/Button';
import Card from './components/Card';

/* OFFSET HEADER FIXED */
const PageWrapper = styled.div`
  padding-top: 72px;
`;

/* LAYOUT */
const Layout = styled.div`
  display: flex;
`;

/* MAIN CONTENT */
const Main = styled.main`
  flex: 1;
  padding: 24px;
  background-color: #f9fafb;

  margin-left: 240px; /* OFFSET SIDEBAR FIXED */
  min-height: calc(100vh - 72px);
`;

/* TITLE */
const Title = styled.h1`
  font-size: 24px;
  margin-bottom: 20px;
`;

/* CARD GRID */
const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
  margin-top: 20px;
`;

/* CODE BLOCK */
const CodeBlock = styled.pre`
  background-color: #111827;
  color: #e5e7eb;
  padding: 16px;
  border-radius: 10px;
  margin: 24px 0;
  font-size: 13px;
  overflow-x: auto;
`;

/* PEMBATAS ANTAR VARIAN DEMO */
const DemoSection = styled.div`
  margin-bottom: 48px;
`;

export default function Page() {
  const [activeComponent, setActiveComponent] = useState('button');

  const renderContent = () => {
    switch (activeComponent) {
      case 'button':
        return (
          <>
            <Title>Komponen Button</Title>

            <Button variant="primary">Primary</Button>{' '}
            <Button variant="secondary">Secondary</Button>{' '}
            <Button variant="danger">Danger</Button>{' '}
            <Button variant="outline">Outline</Button>

            <CodeBlock>{`
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="danger">Danger</Button>
<Button variant="outline">Outline</Button>
            `}</CodeBlock>
          </>
        );

      case 'card':
        return (
            <>
            <Title>Komponen Card</Title>

            <CardGrid>
                <DemoSection>
                <Card
                    title="Yang Hyun-Suk"
                    content="CEO YG"
                    variant="basic"
                    footerText="Basic Footer"
                />
                <CodeBlock>{`
        <Card
        title="Yang Hyun-Suk"
        content="CEO YG"
        variant="basic"
        footerText="Basic Footer"
        />
                `}</CodeBlock>
                </DemoSection>

                <DemoSection>
                <Card
                    title="Login"
                    content="Card unggulan."
                    variant="featured"
                    footerText="Featured Footer"
                />
                <CodeBlock>{`
        <Card
        title="Login"
        content="Card unggulan."
        variant="featured"
        footerText="Featured Footer"
        />
                `}</CodeBlock>
                </DemoSection>

                <DemoSection>
                <Card
                    title="YG U Soul"
                    content="Interior Salah Satu Gedung Entertaiment Big 3 di Korea Selatan."
                    variant="image"
                    imageUrl="https://img.era.id/mHAIL0nV-JsK2GBVfNKEOxdSAj3AUgIvThE38LKX9cM/rs:fill:1280:720/g:sm/bG9jYWw6Ly8vcHVibGlzaGVycy8zODY5MS8yMDIwMDkyMzE1MDUtbWFpbi5qcGVn.jpg"
                    footerText="@ygofficial"
                />
                <CodeBlock>{`
        <Card
        title="YG U Soul"
        content="Interior Salah Satu Gedung Entertaiment Big 3 di Korea Selatan."
        variant="image"
        imageUrl="https://img.era.id/mHAIL0nV-JsK2GBVfNKEOxdSAj3AUgIvThE38LKX9cM/rs:fill:1280:720/g:sm/bG9jYWw6Ly8vcHVibGlzaGVycy8zODY5MS8yMDIwMDkyMzE1MDUtbWFpbi5qcGVn.jpg"
        footerText="@ygofficial"
        />
                `}</CodeBlock>
                </DemoSection>

                <DemoSection>
                <Card
                    title="YG Lighstick"
                    content="Ada Yang Baru Nihh Para YG Stan!!"
                    variant="accent"
                    badgeText="NEW"
                    footerText="Accent Footer"
                />
                <CodeBlock>{`
        <Card
        title="YG Lighstick"
        content="Ada Yang Baru Nihh Para YG Stan!!"
        variant="accent"
        badgeText="NEW"
        footerText="Accent Footer"
        />
                `}</CodeBlock>
                </DemoSection>
            </CardGrid>
            </>
        );

      case 'header':
        return (
            <>
            <Title>Komponen Header</Title>

            <DemoSection>
                <Header />
                <CodeBlock>{`
        <Header />
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Header variant="center" />
                <CodeBlock>{`
        <Header variant="center" />
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Header variant="color" />
                <CodeBlock>{`
        <Header variant="color" /> // dengan Search Bar
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Header variant="gradient" />
                <CodeBlock>{`
        <Header variant="gradient" /> // dengan Burger Menu
                `}</CodeBlock>
            </DemoSection>
            </>
        );


      case 'sidebar':
        return (
            <>
            <Title>Komponen Sidebar</Title>

            <DemoSection>
                <Sidebar setActiveComponent={() => {}} />
                <CodeBlock>{`
        <Sidebar />
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Sidebar variant="compact" />
                <CodeBlock>{`
        <Sidebar variant="compact" />
        // Sidebar versi ringkas (ikon only)
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Sidebar variant="grouped" />
                <CodeBlock>{`
        <Sidebar variant="grouped" />
        // Sidebar dengan pengelompokan menu
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Sidebar variant="collapsible" />
                <CodeBlock>{`
        <Sidebar variant="collapsible" />
        // Sidebar dapat dibuka & ditutup
                `}</CodeBlock>
            </DemoSection>
            </>
        );

      case 'footer':
        return (
            <>
            <Title>Komponen Footer</Title>

            <DemoSection>
                <Footer />
                <CodeBlock>{`
        <Footer />
        // Footer default dengan informasi lengkap
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Footer variant="simple" />
                <CodeBlock>{`
        <Footer variant="simple" />
        // Footer singkat & minimal
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Footer variant="social" />
                <CodeBlock>{`
        <Footer variant="social" />
        // Footer dengan akun media sosial
                `}</CodeBlock>
            </DemoSection>

            <DemoSection>
                <Footer variant="darkSplit" />
                <CodeBlock>{`
        <Footer variant="darkSplit" />
        // Footer corporate dengan layout kiri–kanan
                `}</CodeBlock>
            </DemoSection>
            </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* HEADER UTAMA (FIXED) */}
      <Header fixed />
      <PageWrapper>
        <Layout>
          <Sidebar fixed setActiveComponent={setActiveComponent} />
          <Main>{renderContent()}</Main>
        </Layout>
        <Footer />
      </PageWrapper>
    </>
  );
}