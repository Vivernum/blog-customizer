import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { defaultArticleState, OptionType } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

// Типы для пропсов формы
export type FormProps = {
	handler: TSubmitHandler;
	fontFamily: OptionType,
	fontColor: OptionType,
	bgColor: OptionType,
	contentWidth: OptionType,
	fontSize: OptionType,
};

// Тип для стейтов формы
export type StateOptions = Omit<FormProps, 'handler'>;
// Тип для обработчика сабмитов формы
export type TSubmitHandler = (option?: StateOptions) => void;

// Константа со изначальными стейтами
export const defaultStates = {
	fontFamily: defaultArticleState.fontFamilyOption,
	fontColor: defaultArticleState.fontColor,
	bgColor: defaultArticleState.backgroundColor,
	contentWidth: defaultArticleState.contentWidth,
	fontSize: defaultArticleState.fontSizeOption,
}

const App = () => {
	// Обработчик сабмитов
	function handleSubmit(options?: StateOptions) {
		// Если не были переданы опции(стейты) - устанавливаем изначальные
		if (!options) {
			setState({
				...state,
				...defaultStates,
			});
			return;
		}else setState({
			...state,
			...options,
		});
	};
	// Инициализация стейтов длл непосредственно применения в настройках
	const [state, setState] = useState<FormProps>({
		handler: handleSubmit,
		...defaultStates,
	});

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': state.fontFamily.value,
					'--font-size': state.fontSize.value,
					'--font-color': state.fontColor.value,
					'--container-width': state.contentWidth.value,
					'--bg-color': state.bgColor.value,
				} as CSSProperties
			}>
			<ArticleParamsForm
				handler={handleSubmit}
				bgColor={state.bgColor}
				fontColor={state.fontColor}
				fontFamily={state.fontFamily}
				contentWidth={state.contentWidth}
				fontSize={state.fontSize}
				/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
