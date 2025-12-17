import { CSSProperties, useState } from 'react';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState, OptionType } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

// Типы для пропсов формы
export type FormProps = {
	fontFamily: OptionType;
	fontColor: OptionType;
	bgColor: OptionType;
	contentWidth: OptionType;
	fontSize: OptionType;
};

// Константа со изначальными стейтами
export const defaultStates = {
	fontFamily: defaultArticleState.fontFamilyOption,
	fontColor: defaultArticleState.fontColor,
	bgColor: defaultArticleState.backgroundColor,
	contentWidth: defaultArticleState.contentWidth,
	fontSize: defaultArticleState.fontSizeOption,
};

export const App = () => {
	// Инициализация стейтов длл непосредственно применения в настройках
	const [formOptions, setFormOptions] = useState<FormProps>({
		...defaultStates,
	});

	return (
		<main
			className={styles.main}
			style={
				{
					'--font-family': formOptions.fontFamily.value,
					'--font-size': formOptions.fontSize.value,
					'--font-color': formOptions.fontColor.value,
					'--container-width': formOptions.contentWidth.value,
					'--bg-color': formOptions.bgColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				currentArticleState={formOptions}
				setCurrentArticleState={setFormOptions}
			/>
			<Article />
		</main>
	);
};
