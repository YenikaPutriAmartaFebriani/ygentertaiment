'use client';

import styled from 'styled-components';
import Button from './Button';

/* ================= CONTAINER ================= */
const CardContainer = styled.div`
  border-radius: 14px;
  overflow: hidden;
  width: 100%;
  max-width: 340px;
  background-color: #ffffff;
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
  position: relative;
`;

/* ================= PROFILE CARD ================= */
const ProfileWrapper = styled.div`
  padding: 28px 24px 24px;
  text-align: center;
`;

const ProfileImage = styled.img`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 16px;
  border: 4px solid #4361ee;
`;

const ProfileName = styled.h3`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
`;

const ProfileRole = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 16px;
`;

const BioList = styled.div`
  text-align: left;
  font-size: 14px;
`;

const BioItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px dashed #e5e7eb;
`;

/* ================= LOGIN CARD ================= */
const LoginWrapper = styled.div`
  padding: 26px 24px;
`;

const LoginTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 18px;
  text-align: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
`;

/* ================= IMAGE CARD ================= */
const CardImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const CardContent = styled.div`
  padding: 20px;
`;

const CardTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
`;

const CardText = styled.p`
  font-size: 14px;
  line-height: 1.6;
`;

const CardFooter = styled.div`
  padding: 14px 20px;
  border-top: 1px solid rgba(0,0,0,0.08);
  font-size: 13px;
  opacity: 0.8;
`;

const CardBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #f72585;
  color: white;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: bold;
  border-radius: 6px;
`;

/* ================= PRODUCT CARD ================= */
const ProductWrapper = styled.div`
  padding: 20px;
`;

const ProductPrice = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #16a34a;
  margin: 12px 0;
`;

/* ================= COMPONENT ================= */
export default function Card({
  title,
  content,
  variant = 'basic',
  imageUrl,
  footerText,
  badgeText,

  /* ===== NEW PROPS (AMAN) ===== */
  profileImage,
  bioData,
  imageSrc,
  priceText,
  buttonLabel,
  onButtonClick = () => {},
}) {

  /* ===== PROFILE ===== */
  if (variant === 'basic') {
    const defaultBio = [
      { label: 'Email', value: 'yhs@email.com' },
      { label: 'Telepon', value: '0812-3456-7890' },
      { label: 'Alamat', value: 'Surabaya' },
      { label: 'Status', value: 'Aktif' },
    ];

    return (
      <CardContainer>
        <ProfileWrapper>
          <ProfileImage
            src={
              profileImage ??
              'https://media.zcreators.id/crop/0x0:0x0/x/photo/p2/97/2024/01/23/yang-hyun-suk-978405988.jpg'
            }
          />
          <ProfileName>{title}</ProfileName>
          <ProfileRole>{content}</ProfileRole>

          <BioList>
            {(bioData ?? defaultBio).map((item, index) => (
              <BioItem key={index}>
                <span>{item.label}</span>
                <span>{item.value}</span>
              </BioItem>
            ))}
          </BioList>
        </ProfileWrapper>
      </CardContainer>
    );
  }

  /* ===== LOGIN ===== */
  if (variant === 'featured') {
    return (
      <CardContainer>
        <LoginWrapper>
          <LoginTitle>{title}</LoginTitle>
          <Input placeholder="Email" />
          <Input type="password" placeholder="Password" />
          <Button
            variant="primary"
            style={{ width: '100%' }}
            onClick={onButtonClick}
          >
            {buttonLabel ?? 'Login'}
          </Button>
        </LoginWrapper>
      </CardContainer>
    );
  }

  /* ===== IMAGE ===== */
  if (variant === 'image') {
    return (
      <CardContainer>
        <CardImage
          src={
            imageSrc ??
            'https://img.era.id/mHAIL0nV-JsK2GBVfNKEOxdSAj3AUgIvThE38LKX9cM/rs:fill:1280:720/g:sm/bG9jYWw6Ly8vcHVibGlzaGVycy8zODY5MS8yMDIwMDkyMzE1MDUtbWFpbi5qcGVn.jpg'
          }
        />
        <CardContent>
          <CardTitle>{title}</CardTitle>
          <CardText>{content}</CardText>
        </CardContent>
        {footerText && <CardFooter>{footerText}</CardFooter>}
      </CardContainer>
    );
  }

  /* ===== PRODUCT ===== */
  return (
    <CardContainer>
      {badgeText && <CardBadge>{badgeText}</CardBadge>}

      <CardImage
        src={
          imageSrc ??
          'https://image.koreaboo.com/2024/10/GaeJp3FbEAA_cRv-925x520.jpg'
        }
      />

      <ProductWrapper>
        <CardTitle>{title}</CardTitle>
        <CardText>{content}</CardText>

        <ProductPrice>
          {priceText ?? 'Rp 400.000-750.000'}
        </ProductPrice>

        <Button
          variant="primary"
          style={{ width: '100%' }}
          onClick={onButtonClick}
        >
          {buttonLabel ?? 'Beli Sekarang'}
        </Button>
      </ProductWrapper>
    </CardContainer>
  );
}