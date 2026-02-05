import React, { useState } from "react";

interface CustomizationOption {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

interface CustomizationOptionsProps {
  customizations?: string[];
  onCustomizationChange: (selectedOptions: CustomizationOption[]) => void;
}

const CustomizationOptions: React.FC<CustomizationOptionsProps> = ({
  customizations,
  onCustomizationChange,
}) => {
  const [options, setOptions] = useState<CustomizationOption[]>(
    customizations?.map((custom, index) => {
      // Check if customization has price info in parentheses
      const priceMatch = custom.match(/\+\$(\d+\.?\d*)/);
      const price = priceMatch ? parseFloat(priceMatch[1]) : 0;
      // Remove () from the name completely for clean display
      const name = custom
        .replace(/\s*\+\$\d+\.?\d*\s*/, "")
        .replace(/\s*\([^)]*\)\s*/, "")
        .trim();

      return {
        id: `custom-${index}`,
        name,
        price,
        selected: false,
      };
    }) || [],
  );

  const handleToggle = (optionId: string) => {
    const updatedOptions = options.map((option) =>
      option.id === optionId
        ? { ...option, selected: !option.selected }
        : option,
    );
    setOptions(updatedOptions);
    onCustomizationChange(updatedOptions.filter((opt) => opt.selected));
  };

  const calculateAdditionalPrice = () => {
    return options
      .filter((option) => option.selected)
      .reduce((total, option) => total + option.price, 0);
  };

  if (!customizations || customizations.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        Customizations
        {calculateAdditionalPrice() > 0 && (
          <span className="text-lg font-normal text-red-600 ml-2">
            (+${calculateAdditionalPrice().toFixed(2)})
          </span>
        )}
      </h3>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option.id}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={option.selected}
                onChange={() => handleToggle(option.id)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-700">{option.name}</span>
            </div>
            {option.price > 0 && (
              <span className="text-sm font-medium text-red-600">
                +${option.price.toFixed(2)}
              </span>
            )}
            {option.price === 0 && (
              <span className="text-sm font-medium text-gray-500">Free</span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
};

export default CustomizationOptions;
