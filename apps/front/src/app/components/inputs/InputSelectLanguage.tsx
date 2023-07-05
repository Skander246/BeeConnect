import { useContext } from 'react';

import { Language, supportedLanguages } from '@config/i18n';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import { LanguageContext } from '@providers/LanguageProvider';

const InputSelectLanguage = () => {
  const { setLanguage, language } = useContext(LanguageContext);

  const handleChangeLanguage = (language: Language) => {
    setLanguage(language);
  };

  return (
    <Select
      value={language}
      onChange={(e) => handleChangeLanguage(e.target.value as Language)}
    >
      {supportedLanguages.map((language) => (
        <MenuItem key={language.code} value={language.code}>
          {language.name}
        </MenuItem>
      ))}
    </Select>
  );
};

export default InputSelectLanguage;
