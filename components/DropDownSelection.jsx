import SelectDropdown from 'react-native-select-dropdown';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const postCategories = [
  'Technology',
  'Health',
  'Education',
  'Entertainment',
  'Sports',
  'Travel',
  'Food',
  'Lifestyle',
];

<SelectDropdown
  data={postCategories}
  onSelect={(selectedItem, index) => {
    console.log('Selected Category:', selectedItem, index);
  }}
  renderButton={(selectedItem, isOpened) => {
    return (
      <View style={styles.dropdownButtonStyle}>
        <Text style={styles.dropdownButtonTxtStyle}>
          {selectedItem || 'Select a category'}
        </Text>
        <Icon
          name={isOpened ? 'chevron-up' : 'chevron-down'}
          style={styles.dropdownButtonArrowStyle}
        />
      </View>
    );
  }}
  renderItem={(item, index, isSelected) => {
    return (
      <View
        style={{
          ...styles.dropdownItemStyle,
          ...(isSelected && { backgroundColor: '#D2D9DF' }),
        }}
      >
        <Text style={styles.dropdownItemTxtStyle}>{item}</Text>
      </View>
    );
  }}
  showsVerticalScrollIndicator={false}
  dropdownStyle={styles.dropdownMenuStyle}
/>
