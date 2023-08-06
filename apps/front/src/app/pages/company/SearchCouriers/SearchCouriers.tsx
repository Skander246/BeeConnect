const SearchCouriers = () => {
  return (
    <div>
      <div
        css={{
          marginTop: '30px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <img
          src="../../../assets/homeIcon.png"
          css={{ width: '14px', height: '14px' }}
          alt="homeicon"
        />
        <span
          css={{
            marginLeft: '5px',
            color: '#878A99',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          {' '}
          &gt; &nbsp; Rechercher des courriers
        </span>
      </div>
      <div
        css={{
          display: 'flex',
          marginTop: '10px',
          flexDirection: 'column',
        }}
      >
        <span css={{ fontWeight: 'bold', fontSize: '16px' }}>
          Rechercher des courriers{' '}
        </span>
        <span
          css={{
            marginTop: '5px',

            color: '#878A99',
            fontSize: '12px',
          }}
        >
          Sed ut perspiciatis unde omnis iste nluptatem accustium doloemue
          laudntium
        </span>
      </div>
      <div css={{ display: 'flex', width: '100%', marginTop: '20px' }}>
        <div
          css={{
            height: '500px',
            width: '25%',
            borderRadius: '10px',
            border: '1px solid grey',
          }}
        >
          <div css={{ display: 'flex', flexDirection: 'column' }}>
            <div
              css={{
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <h4>Listes des courriers</h4>
            </div>
            <div css={{ padding: '10px' }}>
              <div
                css={{
                  height: '40px',
                  border: '1px solid grey',
                  borderRadius: '10px',
                }}
              ></div>
            </div>
          </div>
        </div>
        <div
          css={{
            marginLeft: '20px',
            height: '500px',
            borderRadius: '10px',

            width: '70%',
            border: '1px solid grey',
          }}
        ></div>
      </div>
    </div>
  );
};

export default SearchCouriers;
