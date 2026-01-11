'use client';

import styled from 'styled-components';
import PropTypes from 'prop-types';

/* ================= WRAPPER ================= */
const FooterWrapper = styled.footer`
  background: ${({ $variant }) =>
    $variant === 'simple'
      ? '#f9fafb'
      : $variant === 'social'
      ? '#111827'
      : $variant === 'darkSplit'
      ? '#020617'
      : '#212529'};
  color: ${({ $variant }) => ($variant === 'simple' ? '#111827' : 'white')};
  padding: ${({ $variant }) =>
    $variant === 'simple' ? '16px 24px' : '60px 20px'};
`;

/* ================= CONTAINER ================= */
const Container = styled.div`
  max-width: 1200px;
  margin: auto;
`;

/* ================= GRID ================= */
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
`;

/* ================= DARK SPLIT ================= */
const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 60px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

/* ================= TEXT ================= */
const Title = styled.h4`
  margin-bottom: 16px;
  color: #6366f1;
`;

const Text = styled.p`
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.6;
`;

const Link = styled.a`
  display: block;
  margin-bottom: 10px;
  font-size: 14px;
  cursor: pointer;

  &:hover {
    color: #f43f5e;
  }
`;

/* ================= SOCIAL ================= */
const SocialRow = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 16px;
`;

const SocialIcon = styled.span`
  background: #6366f1;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    background: #f43f5e;
  }
`;

/* ================= NEWSLETTER ================= */
const NewsletterBox = styled.div`
  background: #020617;
  border: 1px solid #1e293b;
  padding: 32px;
  border-radius: 16px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 8px;
  border: none;
  margin-bottom: 12px;
  font-size: 14px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #6366f1;
  color: white;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #4f46e5;
  }
`;

const Copyright = styled.div`
  margin-top: 40px;
  text-align: center;
  font-size: 13px;
  opacity: 0.6;
`;

/* ================= COMPONENT ================= */
export default function Footer({
  variant = 'default',

  /* PROPS */
  brandName = 'Design System',
  description = (
    <>
      UTS Ganjil 2025/2026 <br />
      Mata Kuliah Design System
    </>
  ),
  year = new Date().getFullYear(),
  links = ['Button', 'Card', 'Header', 'Sidebar'],
  socials = ['Instagram', 'Facebook', 'Telegram'],
  newsletterPlaceholder = 'Masukkan email anda',
  onSubscribe = () => {},
}) {
  /* ===== VARIANT: SIMPLE ===== */
  if (variant === 'simple') {
    return (
      <FooterWrapper $variant="simple">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>© {year} {brandName}</span>
          <span>🌐</span>
        </div>
      </FooterWrapper>
    );
  }

  /* ===== VARIANT: DARK SPLIT ===== */
  if (variant === 'darkSplit') {
    return (
      <FooterWrapper $variant="darkSplit">
        <Container>
          <SplitLayout>
            <div>
              <Title>Stay Connected</Title>
              <Text>
                Dapatkan update terbaru seputar {brandName}, UI trend,
                dan dokumentasi komponen terbaru.
              </Text>
            </div>

            <NewsletterBox>
              <Title>Newsletter</Title>
              <Input
                type="email"
                placeholder={newsletterPlaceholder}
              />
              <Button onClick={onSubscribe}>Subscribe</Button>
            </NewsletterBox>
          </SplitLayout>

          <Copyright>
            © {year} {brandName} — Interactive Footer
          </Copyright>
        </Container>
      </FooterWrapper>
    );
  }

  /* ===== VARIANT: DEFAULT & SOCIAL ===== */
  return (
    <FooterWrapper $variant={variant}>
      <Container>
        <Grid>
          <div>
            <Title>{brandName}</Title>
            <Text>{description}</Text>

            {variant === 'social' && (
              <SocialRow>
                {socials.map((item, index) => (
                  <SocialIcon key={index}>{item}</SocialIcon>
                ))}
              </SocialRow>
            )}
          </div>

          <div>
            <Title>Komponen</Title>
            {links.map((item, index) => (
              <Link key={index}>{item}</Link>
            ))}
          </div>
        </Grid>

        <Copyright>
          © {year} {brandName} — Default Footer
        </Copyright>
      </Container>
    </FooterWrapper>
  );
}

/* ================= PROPS VALIDATION ================= */
Footer.propTypes = {
  variant: PropTypes.oneOf(['default', 'simple', 'social', 'darkSplit']),
  brandName: PropTypes.string,
  description: PropTypes.node,
  year: PropTypes.number,
  links: PropTypes.arrayOf(PropTypes.string),
  socials: PropTypes.arrayOf(PropTypes.string),
  newsletterPlaceholder: PropTypes.string,
  onSubscribe: PropTypes.func,
};