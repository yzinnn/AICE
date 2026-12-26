const examRounds = [
 {
  "n": 1,
  "title": "펭귄 체중 예측",
  "taskType": "회귀",
  "filename": "penguin.csv",
  "questions": [
   {
    "id": "1",
    "prompt": "펭귄 체중 예측을 위한 데이터 분석과 회귀 모델링에 필요한 라이브러리를 불러오세요.\n\n조건은 다음과 같습니다.\n- pandas는 pd로 불러오세요.\n- numpy는 np로 불러오세요.\n- matplotlib.pyplot은 plt로 불러오세요.\n- seaborn은 sns로 불러오세요.\n- LinearRegression과 RandomForestRegressor를 불러오세요.",
    "context": "",
    "solution": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.ensemble import RandomForestRegressor",
    "note": "데이터 분석에는 pandas와 numpy를 사용하고, 시각화에는 matplotlib과 seaborn을 사용합니다.\n\nLinearRegression은 선형 회귀 모델이고, RandomForestRegressor는 여러 개의 결정 트리를 조합해 예측하는 앙상블 회귀 모델입니다.",
    "steps": [
     {
      "line": "import pandas as pd",
      "parts": [
       "import",
       "pandas",
       "as",
       "pd"
      ],
      "bank": [
       "pd",
       "import",
       "as",
       "pandas"
      ]
     },
     {
      "line": "import numpy as np",
      "parts": [
       "import",
       "numpy",
       "as",
       "np"
      ],
      "bank": [
       "as",
       "np",
       "import",
       "numpy"
      ]
     },
     {
      "line": "import matplotlib.pyplot as plt",
      "parts": [
       "import",
       "matplotlib.pyplot",
       "as",
       "plt"
      ],
      "bank": [
       "matplotlib.pyplot",
       "as",
       "plt",
       "import"
      ]
     },
     {
      "line": "import seaborn as sns",
      "parts": [
       "import",
       "seaborn",
       "as",
       "sns"
      ],
      "bank": [
       "import",
       "seaborn",
       "sns",
       "as"
      ]
     },
     {
      "line": "from sklearn.linear_model import LinearRegression",
      "parts": [
       "from",
       "sklearn.linear_model",
       "import",
       "LinearRegression"
      ],
      "bank": [
       "from",
       "import",
       "sklearn.linear_model",
       "LinearRegression"
      ]
     },
     {
      "line": "from sklearn.ensemble import RandomForestRegressor",
      "parts": [
       "from",
       "sklearn.ensemble",
       "import",
       "RandomForestRegressor"
      ],
      "bank": [
       "sklearn.ensemble",
       "import",
       "RandomForestRegressor",
       "from"
      ]
     }
    ]
   },
   {
    "id": "2",
    "prompt": "penguin.csv 파일을 불러와 penguin_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.\n\n조건은 다음과 같습니다.\n\n- pd.read_csv()를 사용하세요.\n- 데이터프레임 변수명은 penguin_df로 지정하세요.\n- 데이터의 크기를 출력하세요.\n- 앞 5개 행을 출력하세요.",
    "context": "",
    "solution": "penguin_df = pd.read_csv('penguin.csv')\nprint('데이터 크기:', penguin_df.shape)\npenguin_df.head()",
    "note": "pd.read_csv()는 CSV 파일을 데이터프레임으로 불러오는 함수입니다.\nshape를 사용하면 행과 열의 개수를 확인할 수 있습니다.\n이 데이터는 500개의 행과 7개의 컬럼으로 구성되어 있습니다.",
    "steps": [
     {
      "line": "penguin_df = pd.read_csv('penguin.csv')",
      "parts": [
       "penguin_df",
       "=",
       "pd",
       ".read_csv(",
       "'penguin.csv')"
      ],
      "bank": [
       ".read_csv(",
       "=",
       "penguin_df",
       "pd",
       "'penguin.csv')"
      ]
     },
     {
      "line": "print('데이터 크기:', penguin_df.shape)",
      "parts": [
       "print(",
       "'데이터 크기:',",
       "penguin_df",
       ".shape)"
      ],
      "bank": [
       "print(",
       "penguin_df",
       ".shape)",
       "'데이터 크기:',"
      ]
     },
     {
      "line": "penguin_df.head()",
      "parts": [
       "penguin_df",
       ".head()"
      ],
      "bank": [
       "print(",
       "penguin_df",
       ".head()"
      ]
     }
    ]
   },
   {
    "id": "3-1",
    "prompt": "데이터 프레임의 기본 정보를 출력하세요.",
    "context": "모델링 전에 데이터 타입과 결측치 현황을 확인하려 합니다.",
    "solution": "penguin_df.info()",
    "note": "info()는 각 컬럼의 데이터 타입과 Non-Null Count(결측치가 아닌 값의 개수)를 보여줍니다. 이를 통해 수치형 변수와 범주형 변수를 구분하고, 결측치가 있는 컬럼을 확인할 수 있습니다.",
    "steps": [
     {
      "line": "penguin_df.info()",
      "parts": [
       "penguin_df",
       ".info()"
      ],
      "bank": [
       ".mean()",
       "penguin_df",
       ".info()"
      ]
     }
    ]
   },
   {
    "id": "3-2",
    "prompt": "isnull()과 sum()을 이용해 컬럼별 결측치 개수를 확인하세요.",
    "context": "모델링 전에 데이터 타입과 결측치 현황을 확인하려 합니다.",
    "solution": "missing_count = penguin_df.isnull().sum()\nprint(missing_count)",
    "note": "isnull().sum()을 사용하면 컬럼별 결측치 개수를 확인할 수 있습니다.\n이 데이터에서는 sex 컬럼에만 결측치가 25개 존재합니다.",
    "steps": [
     {
      "line": "missing_count = penguin_df.isnull().sum()",
      "parts": [
       "missing_count",
       "=",
       "penguin_df",
       ".isnull()",
       ".sum()"
      ],
      "bank": [
       "=",
       "penguin_df",
       ".sum()",
       "missing_count",
       ".isnull()"
      ]
     },
     {
      "line": "print(missing_count)",
      "parts": [
       "print(",
       "missing_count)"
      ],
      "bank": [
       ".mean()",
       "missing_count)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "3-3",
    "prompt": "결측치가 존재하는 컬럼은 무엇인가요?",
    "context": "모델링 전에 데이터 타입과 결측치 현황을 확인하려 합니다.",
    "choices": [
     "island",
     "species",
     "sex",
     "body_mass_g"
    ],
    "correct": 2,
    "note": "답지 출력에서 sex의 결측치가 25개이고, 나머지 컬럼은 모두 0개입니다.",
    "output": "species               0\nisland                0\nbill_length_mm        0\nbill_depth_mm         0\nflipper_length_mm     0\nsex                  25\nbody_mass_g           0\ndtype: int64"
   },
   {
    "id": "4-1",
    "prompt": "species별 body_mass_g 평균을 막대그래프로 시각화하세요.\n\n조건은 다음과 같습니다.\n- sns.barplot()을 사용하세요.\n- x축은 species, y축은 body_mass_g로 설정하세요.\n- 그래프 제목은 'Species별 평균 체중'으로 설정하세요.",
    "context": "시각화와 통계값을 함께 사용하여 펭귄의 종별 평균 체중을 비교하려 합니다.",
    "solution": "sns.barplot(data=penguin_df, x='species', y='body_mass_g')\nplt.title('Species별 평균 체중')\nplt.show()",
    "note": "sns.barplot()은 범주형 변수별 수치형 변수의 평균을 막대그래프로 표현합니다.\n이를 통해 종별 평균 체중 차이를 시각적으로 비교할 수 있습니다.",
    "steps": [
     {
      "line": "sns.barplot(data=penguin_df, x='species', y='body_mass_g')",
      "parts": [
       "sns",
       ".barplot(",
       "data=penguin_df,",
       "x='species',",
       "y='body_mass_g')"
      ],
      "bank": [
       "data=penguin_df,",
       "y='body_mass_g')",
       ".barplot(",
       "x='species',",
       "sns"
      ]
     },
     {
      "line": "plt.title('Species별 평균 체중')",
      "parts": [
       "plt",
       ".title(",
       "'Species별 평균 체중')"
      ],
      "bank": [
       "'Species별 평균 체중')",
       "plt",
       ".title("
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "plt",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "4-2",
    "prompt": "species별 평균 체중을 계산하세요.",
    "context": "시각화와 통계값을 함께 사용하여 펭귄의 종별 평균 체중을 비교하려 합니다.",
    "solution": "species_mean = penguin_df.groupby('species')['body_mass_g'].mean()\nprint(species_mean)",
    "note": "groupby('species')는 species별로 row를 그룹으로 묶습니다. 그룹화된 데이터를 기반으로 body_mass_g의 평균을 구하면 species별 평균 체중을 계산할 수 있습니다.",
    "steps": [
     {
      "line": "species_mean = penguin_df.groupby('species')['body_mass_g'].mean()",
      "parts": [
       "species_mean",
       "=",
       "penguin_df",
       ".groupby(",
       "'species')[",
       "'body_mass_g']",
       ".mean()"
      ],
      "bank": [
       "'body_mass_g']",
       "=",
       "species_mean",
       ".mean()",
       ".groupby(",
       "penguin_df",
       "'species')["
      ]
     },
     {
      "line": "print(species_mean)",
      "parts": [
       "print(",
       "species_mean)"
      ],
      "bank": [
       ".mean()",
       "print(",
       "species_mean)"
      ]
     }
    ]
   },
   {
    "id": "4-3",
    "prompt": "평균 체중이 가장 높은 종은 무엇인가요?",
    "context": "시각화와 통계값을 함께 사용하여 펭귄의 종별 평균 체중을 비교하려 합니다.",
    "choices": [
     "Adelie",
     "Chinstrap",
     "Gentoo"
    ],
    "correct": 2,
    "note": "답지의 종별 평균에서 Gentoo가 약 7,606g으로 가장 높습니다.",
    "output": "species\nAdelie       5869.352657\nChinstrap    6026.172662\nGentoo       7606.344156\nName: body_mass_g, dtype: float64"
   },
   {
    "id": "5-1",
    "prompt": "두 변수의 관계를 jointplot으로 시각화하세요.\n- x축: flipper_length_mm, y축: body_mass_g\n- kind='reg' 옵션을 사용하여 회귀선을 함께 표시하세요.",
    "context": "flipper_length_mm와 body_mass_g 사이의 관계를 확인하려 합니다.",
    "solution": "sns.jointplot( data=penguin_df,\n               x='flipper_length_mm',\n               y='body_mass_g',\n               kind='reg' )\nplt.show()",
    "note": "jointplot(kind='reg')는 산점도와 회귀선을 함께 보여줍니다.\n이를 통해 두 수치형 변수 사이의 관계를 시각적으로 확인할 수 있습니다.",
    "steps": [
     {
      "line": "sns.jointplot( data=penguin_df,",
      "parts": [
       "sns",
       ".jointplot(",
       "data",
       "=",
       "penguin_df,"
      ],
      "bank": [
       "penguin_df,",
       ".jointplot(",
       "data",
       "sns",
       "="
      ]
     },
     {
      "line": "               x='flipper_length_mm',",
      "parts": [
       "x",
       "=",
       "'flipper_length_mm',"
      ],
      "bank": [
       "=",
       "'flipper_length_mm',",
       "x"
      ]
     },
     {
      "line": "               y='body_mass_g',",
      "parts": [
       "y",
       "=",
       "'body_mass_g',"
      ],
      "bank": [
       "=",
       "y",
       "'body_mass_g',"
      ]
     },
     {
      "line": "               kind='reg' )",
      "parts": [
       "kind",
       "=",
       "'reg')"
      ],
      "bank": [
       "kind",
       "'reg')",
       "="
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       ".show()",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "5-2",
    "prompt": "flipper_length_mm와 body_mass_g의 상관계수를 계산하세요.",
    "context": "flipper_length_mm와 body_mass_g 사이의 관계를 확인하려 합니다.",
    "solution": "corr_value = penguin_df[['flipper_length_mm', 'body_mass_g']].corr()\nprint(corr_value)",
    "note": "corr()을 이용해 두 변수 간의 상관관계를 구할 수 있습니다.\nflipper_length_mm와 body_mass_g의 상관계수는 약 0.80입니다.\n이는 날개 길이가 길수록 체중이 증가하는 강한 양의 상관관계가 있음을 의미합니다.\n다만 상관관계는 인과관계를 의미하지는 않습니다.",
    "steps": [
     {
      "line": "corr_value = penguin_df[['flipper_length_mm', 'body_mass_g']].corr()",
      "parts": [
       "corr_value",
       "=",
       "penguin_df[[",
       "'flipper_length_mm',",
       "'body_mass_g']]",
       ".corr()"
      ],
      "bank": [
       "corr_value",
       "'flipper_length_mm',",
       ".corr()",
       "=",
       "penguin_df[[",
       "'body_mass_g']]"
      ]
     },
     {
      "line": "print(corr_value)",
      "parts": [
       "print(",
       "corr_value)"
      ],
      "bank": [
       "corr_value)",
       ".sum()",
       "print("
      ]
     }
    ]
   },
   {
    "id": "6",
    "prompt": "sex 컬럼의 결측치를 최빈값으로 처리하세요.\n\n조건은 다음과 같습니다.\n\n- sex 컬럼의 최빈값을 확인하세요.\n- sex 컬럼의 결측치를 최빈값으로 대체하세요.\n- 결측치 처리 후 전체 결측치 개수를 출력하세요.\n- 다음 코드를 사용하세요",
    "context": "",
    "solution": "print('처리 전 결측치:', penguin_df['sex'].isnull().sum())\n\nsex_mode = penguin_df['sex'].mode()[0]\nprint('최빈값:', sex_mode)\n\npenguin_df['sex'] = penguin_df['sex'].fillna(sex_mode)\nprint('처리 후 전체 결측치 수:', penguin_df.isnull().sum().sum())",
    "note": "범주형 변수의 결측치는 최빈값으로 대체하는 방법을 자주 사용합니다.\nmode()는 최빈값을 반환하며, 결과가 Series 형태이므로 [0]을 사용해 첫 번째 값을 선택합니다.",
    "scaffold": "print('처리 전 결측치:', penguin_df['sex'].isnull().sum())\n\n# 여기에 답안을 작성하세요.\nprint('최빈값:', sex_mode)\n\n# 여기에 답안을 작성하세요.\nprint('처리 후 전체 결측치 수:', penguin_df.isnull().sum().sum())",
    "steps": [
     {
      "line": "print('처리 전 결측치:', penguin_df['sex'].isnull().sum())",
      "parts": [
       "print(",
       "'처리 전 결측치:',",
       "penguin_df[",
       "'sex']",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "print(",
       "'처리 전 결측치:',",
       ".isnull()",
       ".sum())",
       "'sex']",
       "penguin_df["
      ]
     },
     {
      "line": "sex_mode = penguin_df['sex'].mode()[0]",
      "parts": [
       "sex_mode",
       "=",
       "penguin_df[",
       "'sex']",
       ".mode()[",
       "0]"
      ],
      "bank": [
       "sex_mode",
       "0]",
       "'sex']",
       "penguin_df[",
       ".mode()[",
       "="
      ]
     },
     {
      "line": "print('최빈값:', sex_mode)",
      "parts": [
       "print(",
       "'최빈값:',",
       "sex_mode)"
      ],
      "bank": [
       "print(",
       "sex_mode)",
       "'최빈값:',"
      ]
     },
     {
      "line": "penguin_df['sex'] = penguin_df['sex'].fillna(sex_mode)",
      "parts": [
       "penguin_df[",
       "'sex']",
       "=",
       "penguin_df[",
       "'sex']",
       ".fillna(",
       "sex_mode)"
      ],
      "bank": [
       ".fillna(",
       "=",
       "penguin_df[",
       "penguin_df[",
       "'sex']",
       "'sex']",
       "sex_mode)"
      ]
     },
     {
      "line": "print('처리 후 전체 결측치 수:', penguin_df.isnull().sum().sum())",
      "parts": [
       "print(",
       "'처리 후 전체 결측치 수:',",
       "penguin_df",
       ".isnull()",
       ".sum()",
       ".sum())"
      ],
      "bank": [
       "'처리 후 전체 결측치 수:',",
       ".sum()",
       ".sum())",
       "print(",
       ".isnull()",
       "penguin_df"
      ]
     }
    ]
   },
   {
    "id": "7",
    "prompt": "species, island, sex 컬럼을 원-핫 인코딩하세요.\n\n조건은 다음과 같습니다.\n- pd.get_dummies()를 사용하세요.\n- 결과는 penguin_encoded 변수에 저장하세요.\n- 다중공선성 방지를 위해 drop_first=True를 설정하세요.\n- 인코딩 후 데이터의 컬럼 수를 출력하세요.\n- 인코딩 후 데이터프레임의 상위 5개만 출력하세요.",
    "context": "",
    "solution": "penguin_encoded = pd.get_dummies(penguin_df,\n                                 columns=['species', 'island', 'sex'],\n                                 drop_first=True )\nprint('인코딩 후 컬럼 수:', penguin_encoded.shape[1])\npenguin_encoded.head()",
    "note": "머신러닝 모델은 문자열 범주를 그대로 처리하기 어렵기 때문에 원-핫 인코딩을 사용합니다.\ndrop_first=True는 각 범주형 변수에서 첫 번째 더미 변수를 제거하여 다중공선성 문제를 줄이는 옵션입니다.",
    "steps": [
     {
      "line": "penguin_encoded = pd.get_dummies(penguin_df,",
      "parts": [
       "penguin_encoded",
       "=",
       "pd",
       ".get_dummies(",
       "penguin_df,"
      ],
      "bank": [
       "penguin_df,",
       "=",
       "pd",
       "penguin_encoded",
       ".get_dummies("
      ]
     },
     {
      "line": "                                 columns=['species', 'island', 'sex'],",
      "parts": [
       "columns",
       "=[",
       "'species',",
       "'island',",
       "'sex'],"
      ],
      "bank": [
       "=[",
       "'species',",
       "'island',",
       "'sex'],",
       "columns"
      ]
     },
     {
      "line": "                                 drop_first=True )",
      "parts": [
       "drop_first",
       "=",
       "True)"
      ],
      "bank": [
       "drop_first",
       "True)",
       "="
      ]
     },
     {
      "line": "print('인코딩 후 컬럼 수:', penguin_encoded.shape[1])",
      "parts": [
       "print(",
       "'인코딩 후 컬럼 수:',",
       "penguin_encoded",
       ".shape[",
       "1])"
      ],
      "bank": [
       ".shape[",
       "'인코딩 후 컬럼 수:',",
       "1])",
       "penguin_encoded",
       "print("
      ]
     },
     {
      "line": "penguin_encoded.head()",
      "parts": [
       "penguin_encoded",
       ".head()"
      ],
      "bank": [
       "penguin_encoded",
       ".head()",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "8-1",
    "prompt": "scikit-learn의 train_test_split를 import 하세요.",
    "context": "body_mass_g를 예측하기 위해 피처 데이터와 타깃 데이터를 분리한 뒤, 훈련 데이터와 검증 데이터로 나누세요.\n- 대상 데이터프레임: penguin_encoded",
    "solution": "from sklearn.model_selection import train_test_split",
    "note": "",
    "steps": [
     {
      "line": "from sklearn.model_selection import train_test_split",
      "parts": [
       "from",
       "sklearn.model_selection",
       "import",
       "train_test_split"
      ],
      "bank": [
       "from",
       "train_test_split",
       "sklearn.model_selection",
       "import"
      ]
     }
    ]
   },
   {
    "id": "8-2",
    "prompt": "X와 y의 값을 저장하세요. body_mass_g를 y로(df.drop 사용), 나머지 컬럼을 X로 할당하세요.",
    "context": "body_mass_g를 예측하기 위해 피처 데이터와 타깃 데이터를 분리한 뒤, 훈련 데이터와 검증 데이터로 나누세요.\n- 대상 데이터프레임: penguin_encoded",
    "solution": "X = penguin_encoded.drop('body_mass_g', axis=1)\ny = penguin_encoded['body_mass_g']",
    "note": "df.drop('타겟', axis=1)으로 '타겟'을 제외한 나머지를 X로 저장하고, y를 '타겟'으로 저장합니다.",
    "steps": [
     {
      "line": "X = penguin_encoded.drop('body_mass_g', axis=1)",
      "parts": [
       "X",
       "=",
       "penguin_encoded",
       ".drop(",
       "'body_mass_g',",
       "axis=1)"
      ],
      "bank": [
       "X",
       "axis=1)",
       "=",
       ".drop(",
       "penguin_encoded",
       "'body_mass_g',"
      ]
     },
     {
      "line": "y = penguin_encoded['body_mass_g']",
      "parts": [
       "y",
       "=",
       "penguin_encoded[",
       "'body_mass_g']"
      ],
      "bank": [
       "=",
       "y",
       "penguin_encoded[",
       "'body_mass_g']"
      ]
     }
    ]
   },
   {
    "id": "8-3",
    "prompt": "훈련 데이터와 검증 데이터를 분리하세요.\n- 검증 데이터 비율은 20%로 설정하세요.\n- random_state=42\n- 훈련 데이터와 검증 데이터의 크기를 출력하세요.",
    "context": "body_mass_g를 예측하기 위해 피처 데이터와 타깃 데이터를 분리한 뒤, 훈련 데이터와 검증 데이터로 나누세요.\n- 대상 데이터프레임: penguin_encoded",
    "solution": "X_train, X_valid, y_train, y_valid = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(f'학습 세트: {X_train.shape}, 검증 세트: {X_valid.shape}')",
    "note": "train_test_split(X, y, test_size=0.2, random_state=42)로 분할합니다.\n\n회귀 문제에서는 분류 문제처럼 stratify를 필수로 사용하지 않습니다.",
    "steps": [
     {
      "line": "X_train, X_valid, y_train, y_valid = train_test_split(X, y, test_size=0.2, random_state=42)",
      "parts": [
       "X_train,",
       "X_valid,",
       "y_train,",
       "y_valid=train_test_split(",
       "X,",
       "y,",
       "test_size=0.2,",
       "random_state=42)"
      ],
      "bank": [
       "y_train,",
       "random_state=42)",
       "X,",
       "y,",
       "test_size=0.2,",
       "y_valid=train_test_split(",
       "X_valid,",
       "X_train,"
      ]
     },
     {
      "line": "print(f'학습 세트: {X_train.shape}, 검증 세트: {X_valid.shape}')",
      "parts": [
       "print(",
       "f'학습 세트: {X_train.shape}, 검증 세트: {X_valid.shape}')"
      ],
      "bank": [
       "print(",
       "f'학습 세트: {X_train.shape}, 검증 세트: {X_valid.shape}')",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "9-1",
    "prompt": "StandardScaler를 생성하세요.",
    "context": "수치형·인코딩된 피처들의 스케일을 표준화하려 합니다.",
    "solution": "from sklearn.preprocessing import StandardScaler\nscaler = StandardScaler()",
    "note": "StandardScaler는 각 피처를 평균 0, 표준편차 1이 되도록 변환합니다.",
    "steps": [
     {
      "line": "from sklearn.preprocessing import StandardScaler",
      "parts": [
       "from",
       "sklearn.preprocessing",
       "import",
       "StandardScaler"
      ],
      "bank": [
       "StandardScaler",
       "sklearn.preprocessing",
       "import",
       "from"
      ]
     },
     {
      "line": "scaler = StandardScaler()",
      "parts": [
       "scaler",
       "=",
       "StandardScaler()"
      ],
      "bank": [
       "StandardScaler()",
       "=",
       "scaler"
      ]
     }
    ]
   },
   {
    "id": "9-2",
    "prompt": "훈련 데이터에는 fit_transform(), 검증 데이터에는 transform()을 적용하세요.",
    "context": "수치형·인코딩된 피처들의 스케일을 표준화하려 합니다.",
    "solution": "X_train_scaled = scaler.fit_transform(X_train)\nX_valid_scaled = scaler.transform(X_valid)",
    "note": "훈련 데이터에는 스케일링 기준을 학습해야 하므로 fit_transform()을 사용합니다.\n검증 데이터에는 훈련 데이터에서 학습한 기준만 적용해야 하므로 transform()을 사용합니다.\n검증 데이터에 fit_transform()을 사용하면 데이터 누수가 발생할 수 있습니다.",
    "steps": [
     {
      "line": "X_train_scaled = scaler.fit_transform(X_train)",
      "parts": [
       "X_train_scaled",
       "=",
       "scaler",
       ".fit_transform(",
       "X_train)"
      ],
      "bank": [
       ".fit_transform(",
       "X_train)",
       "=",
       "scaler",
       "X_train_scaled"
      ]
     },
     {
      "line": "X_valid_scaled = scaler.transform(X_valid)",
      "parts": [
       "X_valid_scaled",
       "=",
       "scaler",
       ".transform(",
       "X_valid)"
      ],
      "bank": [
       "=",
       "X_valid_scaled",
       "scaler",
       ".transform(",
       "X_valid)"
      ]
     }
    ]
   },
   {
    "id": "9-3",
    "prompt": "스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.",
    "context": "수치형·인코딩된 피처들의 스케일을 표준화하려 합니다.",
    "solution": "print(round(np.max(X_valid_scaled)))",
    "note": "StandardScaler는 값을 0과 1 사이로 바꾸는 방법이 아닙니다.\n따라서 변환 후에도 1보다 큰 값이 나올 수 있습니다.",
    "steps": [
     {
      "line": "print(round(np.max(X_valid_scaled)))",
      "parts": [
       "print(",
       "round(",
       "np",
       ".max(",
       "X_valid_scaled)))"
      ],
      "bank": [
       ".max(",
       "round(",
       "print(",
       "X_valid_scaled)))",
       "np"
      ]
     }
    ]
   },
   {
    "id": "10-1",
    "prompt": "LinearRegression 모델을 학습하세요.\n조건은 다음과 같습니다.\n- 모델은 model_lr 변수에 저장하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "펭귄 체중을 예측하기 위해 두 개의 회귀 모델을 학습하세요.",
    "solution": "model_lr = LinearRegression()\nmodel_lr.fit(X_train_scaled, y_train)\nprint('LinearRegression 학습 완료')",
    "note": "LinearRegression은 피처와 타깃 사이의 선형 관계를 기반으로 연속형 값을 예측하는 회귀 모델입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('LinearRegression 학습 완료')",
    "steps": [
     {
      "line": "model_lr = LinearRegression()",
      "parts": [
       "model_lr",
       "=",
       "LinearRegression()"
      ],
      "bank": [
       "=",
       "model_lr",
       "LinearRegression()"
      ]
     },
     {
      "line": "model_lr.fit(X_train_scaled, y_train)",
      "parts": [
       "model_lr",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       "model_lr",
       "y_train)",
       "X_train_scaled,",
       ".fit("
      ]
     },
     {
      "line": "print('LinearRegression 학습 완료')",
      "parts": [
       "print(",
       "'LinearRegression 학습 완료')"
      ],
      "bank": [
       "'LinearRegression 학습 완료')",
       "print(",
       ".count()"
      ]
     }
    ]
   },
   {
    "id": "10-2",
    "prompt": "RandomForestRegressor 모델을 학습하세요.\n조건은 다음과 같습니다.\n\n- 모델은 model_rf 변수에 저장하세요.\n- max_depth=5를 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "펭귄 체중을 예측하기 위해 두 개의 회귀 모델을 학습하세요.",
    "solution": "model_rf = RandomForestRegressor(max_depth=5, random_state=42)\nmodel_rf.fit(X_train_scaled, y_train)\nprint('RandomForestRegressor 학습 완료')",
    "note": "RandomForestRegressor는 여러 개의 결정 트리를 조합하여 예측하는 회귀 모델입니다.\nmax_depth는 각 트리의 최대 깊이를 제한하는 하이퍼파라미터입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('RandomForestRegressor 학습 완료')",
    "steps": [
     {
      "line": "model_rf = RandomForestRegressor(max_depth=5, random_state=42)",
      "parts": [
       "model_rf",
       "=",
       "RandomForestRegressor(",
       "max_depth=5,",
       "random_state=42)"
      ],
      "bank": [
       "=",
       "max_depth=5,",
       "RandomForestRegressor(",
       "model_rf",
       "random_state=42)"
      ]
     },
     {
      "line": "model_rf.fit(X_train_scaled, y_train)",
      "parts": [
       "model_rf",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       ".fit(",
       "model_rf",
       "X_train_scaled,",
       "y_train)"
      ]
     },
     {
      "line": "print('RandomForestRegressor 학습 완료')",
      "parts": [
       "print(",
       "'RandomForestRegressor 학습 완료')"
      ],
      "bank": [
       "print(",
       "'RandomForestRegressor 학습 완료')",
       ".count()"
      ]
     }
    ]
   },
   {
    "id": "11-1",
    "prompt": "다음 가이드에 따라 특성 중요도를 파악하는데 에러가 나고 있습니다. 코드의 오류를 정정하세요.\n\n1.  특성 중요도 점수와 변수 이름을 매핑하여 DataFrame 을 만드세요.\n2.  중요도 점수를 기준으로 내림차순 정렬하고 상위 5개만 선정하세요.\n3. 중요도 점수를 수평 막대 그래프( barplot )로 시각화하세요.",
    "context": "모델의 해석력을 이해하기 위해 RandomForest 모델의 특성 중요도를 파악하려 합니다.",
    "solution": "fi = pd.DataFrame({'feature': X.columns, 'importance': model_rf.feature_importances_})\nfi = fi.sort_values('importance', ascending=False)[:5]\nsns.barplot(x='importance', y='feature', data=fi)\nplt.title('특성 중요도 Top 5')\nplt.show( )",
    "note": "올바른 속성명은 feature_importances_(언더바 포함)이며, 정렬 시 sort_index 대신 sort_values를 사용해야 합니다.",
    "scaffold": "#(코드 셀) 다음 코드의 오류를 정정하고 실행하세요.\n\nfi = pd.DataFrame({'feature': X.columns, 'importance': model_rf.importances})\nfi = fi.sort_index('importance', ascending=False)[:5]\nsns.barplot(x='importance', y='feature', data=fi)\nplt.title('특성 중요도 Top 5')\nplt.show( )",
    "steps": [
     {
      "line": "fi = pd.DataFrame({'feature': X.columns, 'importance': model_rf.feature_importances_})",
      "parts": [
       "fi",
       "=",
       "pd",
       ".DataFrame(",
       "{",
       "'feature':",
       "X",
       ".columns,",
       "'importance':",
       "model_rf",
       ".feature_importances_})"
      ],
      "bank": [
       "=",
       "pd",
       "'importance':",
       "{",
       "'feature':",
       "model_rf",
       ".feature_importances_})",
       "fi",
       ".columns,",
       ".DataFrame(",
       "X"
      ]
     },
     {
      "line": "fi = fi.sort_values('importance', ascending=False)[:5]",
      "parts": [
       "fi",
       "=",
       "fi",
       ".sort_values(",
       "'importance',",
       "ascending=False)[:",
       "5]"
      ],
      "bank": [
       "=",
       ".sort_values(",
       "ascending=False)[:",
       "5]",
       "'importance',",
       "fi",
       "fi"
      ]
     },
     {
      "line": "sns.barplot(x='importance', y='feature', data=fi)",
      "parts": [
       "sns",
       ".barplot(",
       "x='importance',",
       "y='feature',",
       "data=fi)"
      ],
      "bank": [
       "data=fi)",
       "y='feature',",
       "x='importance',",
       "sns",
       ".barplot("
      ]
     },
     {
      "line": "plt.title('특성 중요도 Top 5')",
      "parts": [
       "plt",
       ".title(",
       "'특성 중요도 Top 5')"
      ],
      "bank": [
       "plt",
       "'특성 중요도 Top 5')",
       ".title("
      ]
     },
     {
      "line": "plt.show( )",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".count()",
       "plt",
       ".show()"
      ]
     }
    ]
   },
   {
    "id": "11-2",
    "prompt": "출력된 그래프에서 가장 높은 중요도를 보이는 변수명을 작성하세요.",
    "context": "모델의 해석력을 이해하기 위해 RandomForest 모델의 특성 중요도를 파악하려 합니다.",
    "choices": [
     "sex_Male",
     "species_Gentoo",
     "bill_length_mm",
     "flipper_length_mm"
    ],
    "correct": 1,
    "note": "답지 출력에서 species_Gentoo의 특성 중요도는 0.845700으로 가장 높습니다.",
    "output": "feature  importance\n4     species_Gentoo    0.845700\n7           sex_Male    0.113726\n0     bill_length_mm    0.014566\n2  flipper_length_mm    0.014266\n1      bill_depth_mm    0.010186"
   },
   {
    "id": "12-1",
    "prompt": "두 모델의 MAE와 R² Score를 계산하세요.\n조건은 다음과 같습니다.\n\n- mean_absolute_error와 r2_score를 사용하세요.\n- 검증 데이터 X_valid_scaled, y_valid를 사용하세요.\n- 각 모델의 MAE와 R² Score를 출력하세요.",
    "context": "앞서 학습한 LinearRegression과 RandomForestRegressor 모델의 성능을 비교하세요.",
    "solution": "from sklearn.metrics import mean_absolute_error, r2_score\n\ny_pred_lr = model_lr.predict(X_valid_scaled)\ny_pred_rf = model_rf.predict(X_valid_scaled)\n\nlr_mae = mean_absolute_error(y_valid, y_pred_lr)\nlr_r2 = r2_score(y_valid, y_pred_lr)\n\nrf_mae = mean_absolute_error(y_valid, y_pred_rf)\nrf_r2 = r2_score(y_valid, y_pred_rf)\n\nprint(f'LinearRegression MAE: {lr_mae:.2f}')\nprint(f'LinearRegression R² : {lr_r2:.4f}')\n\nprint(f'RandomForest MAE: {rf_mae:.2f}')\nprint(f'RandomForest R² : {rf_r2:.4f}')",
    "note": "MAE는 실제 체중과 예측 체중의 평균 절대 오차입니다. 값이 작을수록 좋습니다.\nR² Score는 모델이 타깃의 변동성을 얼마나 잘 설명하는지 나타내며, 일반적으로 1에 가까울수록 좋습니다.\n\n이 데이터에서는 두 모델의 성능이 매우 비슷합니다.\nRandomForest의 R²가 약간 높지만, MAE는 LinearRegression이 약간 낮습니다. 따라서 단일 지표만으로 모델을 판단하기보다 여러 지표를 함께 확인해야 합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint(f'LinearRegression MAE: {lr_mae:.2f}')\nprint(f'LinearRegression R² : {lr_r2:.4f}')\n\nprint(f'RandomForest MAE: {rf_mae:.2f}')\nprint(f'RandomForest R² : {rf_r2:.4f}')",
    "steps": [
     {
      "line": "from sklearn.metrics import mean_absolute_error, r2_score",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "mean_absolute_error,",
       "r2_score"
      ],
      "bank": [
       "import",
       "mean_absolute_error,",
       "sklearn.metrics",
       "r2_score",
       "from"
      ]
     },
     {
      "line": "y_pred_lr = model_lr.predict(X_valid_scaled)",
      "parts": [
       "y_pred_lr",
       "=",
       "model_lr",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       "X_valid_scaled)",
       "model_lr",
       "y_pred_lr",
       ".predict(",
       "="
      ]
     },
     {
      "line": "y_pred_rf = model_rf.predict(X_valid_scaled)",
      "parts": [
       "y_pred_rf",
       "=",
       "model_rf",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       ".predict(",
       "X_valid_scaled)",
       "model_rf",
       "=",
       "y_pred_rf"
      ]
     },
     {
      "line": "lr_mae = mean_absolute_error(y_valid, y_pred_lr)",
      "parts": [
       "lr_mae",
       "=",
       "mean_absolute_error(",
       "y_valid,",
       "y_pred_lr)"
      ],
      "bank": [
       "=",
       "lr_mae",
       "mean_absolute_error(",
       "y_pred_lr)",
       "y_valid,"
      ]
     },
     {
      "line": "lr_r2 = r2_score(y_valid, y_pred_lr)",
      "parts": [
       "lr_r2",
       "=",
       "r2_score(",
       "y_valid,",
       "y_pred_lr)"
      ],
      "bank": [
       "r2_score(",
       "y_valid,",
       "y_pred_lr)",
       "=",
       "lr_r2"
      ]
     },
     {
      "line": "rf_mae = mean_absolute_error(y_valid, y_pred_rf)",
      "parts": [
       "rf_mae",
       "=",
       "mean_absolute_error(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "=",
       "y_valid,",
       "rf_mae",
       "y_pred_rf)",
       "mean_absolute_error("
      ]
     },
     {
      "line": "rf_r2 = r2_score(y_valid, y_pred_rf)",
      "parts": [
       "rf_r2",
       "=",
       "r2_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "=",
       "y_valid,",
       "rf_r2",
       "r2_score(",
       "y_pred_rf)"
      ]
     },
     {
      "line": "print(f'LinearRegression MAE: {lr_mae:.2f}')",
      "parts": [
       "print(",
       "f'LinearRegression MAE: {lr_mae:.2f}')"
      ],
      "bank": [
       "f'LinearRegression MAE: {lr_mae:.2f}')",
       ".mean()",
       "print("
      ]
     },
     {
      "line": "print(f'LinearRegression R² : {lr_r2:.4f}')",
      "parts": [
       "print(",
       "f'LinearRegression R² : {lr_r2:.4f}')"
      ],
      "bank": [
       "print(",
       "f'LinearRegression R² : {lr_r2:.4f}')",
       ".sum()"
      ]
     },
     {
      "line": "print(f'RandomForest MAE: {rf_mae:.2f}')",
      "parts": [
       "print(",
       "f'RandomForest MAE: {rf_mae:.2f}')"
      ],
      "bank": [
       ".mean()",
       "f'RandomForest MAE: {rf_mae:.2f}')",
       "print("
      ]
     },
     {
      "line": "print(f'RandomForest R² : {rf_r2:.4f}')",
      "parts": [
       "print(",
       "f'RandomForest R² : {rf_r2:.4f}')"
      ],
      "bank": [
       "print(",
       "f'RandomForest R² : {rf_r2:.4f}')",
       "print("
      ]
     }
    ]
   },
   {
    "id": "12-2",
    "prompt": "회귀 평가 지표 중 값이 1에 가까울수록 좋은 지표를 고르세요.",
    "context": "앞서 학습한 LinearRegression과 RandomForestRegressor 모델의 성능을 비교하세요.",
    "choices": [
     "MAE",
     "R² Score",
     "Loss",
     "Error"
    ],
    "correct": 1,
    "note": "R² Score는 1에 가까울수록 모델이 데이터를 잘 설명한다는 의미입니다.\n반면 MAE, Loss, Error는 일반적으로 작을수록 좋습니다."
   },
   {
    "id": "13-1",
    "prompt": "Sequential 모델을 사용하세요.\n\n조건은 다음과 같습니다.\n- 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.\n- 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.\n- 출력층은 Dense(1, activation='linear')로 구성하세요.\n- 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.",
    "context": "TensorFlow Keras를 사용하여 펭귄 체중을 예측하는 딥러닝 회귀 모델을 구성하세요.",
    "solution": "from tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense\n\nmodel = Sequential([\n    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),\n    Dense(32, activation='relu'),\n    Dense(1, activation='linear') ])",
    "note": "체중은 연속형 숫자이므로 이 문제는 회귀 문제입니다.\n회귀 모델의 출력층은 일반적으로 Dense(1, activation='linear')를 사용합니다.",
    "scaffold": "from tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense\n\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "from tensorflow.keras.models import Sequential",
      "parts": [
       "from",
       "tensorflow.keras.models",
       "import",
       "Sequential"
      ],
      "bank": [
       "tensorflow.keras.models",
       "from",
       "Sequential",
       "import"
      ]
     },
     {
      "line": "from tensorflow.keras.layers import Dense",
      "parts": [
       "from",
       "tensorflow.keras.layers",
       "import",
       "Dense"
      ],
      "bank": [
       "tensorflow.keras.layers",
       "import",
       "from",
       "Dense"
      ]
     },
     {
      "line": "model = Sequential([",
      "parts": [
       "model",
       "=",
       "Sequential(["
      ],
      "bank": [
       "Sequential([",
       "=",
       "model"
      ]
     },
     {
      "line": "    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),",
      "parts": [
       "Dense(",
       "64,",
       "activation='relu',",
       "input_shape",
       "=(",
       "X_train_scaled",
       ".shape[",
       "1],)),"
      ],
      "bank": [
       "input_shape",
       ".shape[",
       "64,",
       "X_train_scaled",
       "=(",
       "Dense(",
       "activation='relu',",
       "1],)),"
      ]
     },
     {
      "line": "    Dense(32, activation='relu'),",
      "parts": [
       "Dense(",
       "32,",
       "activation",
       "=",
       "'relu'),"
      ],
      "bank": [
       "=",
       "Dense(",
       "'relu'),",
       "activation",
       "32,"
      ]
     },
     {
      "line": "    Dense(1, activation='linear') ])",
      "parts": [
       "Dense(",
       "1,",
       "activation",
       "=",
       "'linear')])"
      ],
      "bank": [
       "activation",
       "Dense(",
       "1,",
       "=",
       "'linear')])"
      ]
     }
    ]
   },
   {
    "id": "13-2",
    "prompt": "EarlyStopping을 사용하세요.\n- monitor='val_loss', patience=10, restore_best_weights=True로 설정하세요.\n- estop 변수에 저장하세요.",
    "context": "TensorFlow Keras를 사용하여 펭귄 체중을 예측하는 딥러닝 회귀 모델을 구성하세요.",
    "solution": "from tensorflow.keras.callbacks import EarlyStopping\n\nestop = EarlyStopping(\n    monitor='val_loss',\n    patience=10,\n    restore_best_weights=True )",
    "note": "EarlyStopping은 검증 손실이 더 이상 개선되지 않을 때 학습을 조기에 중단하여 과적합을 줄이는 데 도움을 줍니다.",
    "scaffold": "from tensorflow.keras.callbacks import EarlyStopping\n\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "from tensorflow.keras.callbacks import EarlyStopping",
      "parts": [
       "from",
       "tensorflow.keras.callbacks",
       "import",
       "EarlyStopping"
      ],
      "bank": [
       "tensorflow.keras.callbacks",
       "EarlyStopping",
       "from",
       "import"
      ]
     },
     {
      "line": "estop = EarlyStopping(",
      "parts": [
       "estop",
       "=",
       "EarlyStopping("
      ],
      "bank": [
       "EarlyStopping(",
       "=",
       "estop"
      ]
     },
     {
      "line": "    monitor='val_loss',",
      "parts": [
       "monitor",
       "=",
       "'val_loss',"
      ],
      "bank": [
       "'val_loss',",
       "monitor",
       "="
      ]
     },
     {
      "line": "    patience=10,",
      "parts": [
       "patience",
       "=",
       "10,"
      ],
      "bank": [
       "10,",
       "=",
       "patience"
      ]
     },
     {
      "line": "    restore_best_weights=True )",
      "parts": [
       "restore_best_weights",
       "=",
       "True)"
      ],
      "bank": [
       "True)",
       "restore_best_weights",
       "="
      ]
     }
    ]
   },
   {
    "id": "13-3",
    "prompt": "모델 컴파일 단계에서 최적화 방법, 손실 함수, 평가 지표를 설정하세요.\n- 최적화 알고리즘은 Adam, 손실 함수는 mse, 평가지표는 mae를 사용하세요.",
    "context": "TensorFlow Keras를 사용하여 펭귄 체중을 예측하는 딥러닝 회귀 모델을 구성하세요.",
    "solution": "model.compile(\n    optimizer='adam',\n    loss='mse',\n    metrics=['mae'] )",
    "note": "모델 컴파일 단계입니다. 학습을 시작하기 전에 최적화 방법(optimizer), 손실 함수(loss), 평가 지표(metrics)를 설정하는 과정입니다.\n- optimizer='adam': 가중치를 업데이트하는 최적화 알고리즘으로 Adam 사용\n- loss='mse': 평균제곱오차(Mean Squared Error)를 손실 함수로 사용(회귀 문제에 적합)\n- metrics=['mae']: 학습/평가 과정에서 평균절대오차(Mean Absolute Error)를 추가로 모니터링",
    "steps": [
     {
      "line": "model.compile(",
      "parts": [
       "model",
       ".compile("
      ],
      "bank": [
       ".sum()",
       "model",
       ".compile("
      ]
     },
     {
      "line": "    optimizer='adam',",
      "parts": [
       "optimizer",
       "=",
       "'adam',"
      ],
      "bank": [
       "=",
       "'adam',",
       "optimizer"
      ]
     },
     {
      "line": "    loss='mse',",
      "parts": [
       "loss",
       "=",
       "'mse',"
      ],
      "bank": [
       "loss",
       "'mse',",
       "="
      ]
     },
     {
      "line": "    metrics=['mae'] )",
      "parts": [
       "metrics",
       "=[",
       "'mae'])"
      ],
      "bank": [
       "=[",
       "'mae'])",
       "metrics"
      ]
     }
    ]
   },
   {
    "id": "13-4",
    "prompt": "컴파일된 모델을 실제 데이터로 학습시키세요.\n- 학습에 사용될 입력 데이터와정답은 X_train_scaled, y_train 입니다.\n- 전체 학습 데이터를 최대 100번 반복 학습합니다.\n- 한 번에 32개씩 데이터를 묶어서 가중치를 업데이트 합니다.\n- 과적합 모니터링 용으로 매 epoch마다 검증 데이터로 성능을 평가합니다.\n- EarlyStopping 콜백을 적용합니다.\n- 학습 진행 상황을 출력하지 않습니다.\n- 학습 결과는 history 변수에 저장하세요.",
    "context": "TensorFlow Keras를 사용하여 펭귄 체중을 예측하는 딥러닝 회귀 모델을 구성하세요.",
    "solution": "history = model.fit(\n    X_train_scaled,\n    y_train,\n    epochs=100,\n    batch_size=32,\n    validation_data=(X_valid_scaled, y_valid),\n    callbacks=[estop],\n    verbose=0 )\n\nprint('딥러닝 모델 학습 완료')",
    "note": "모델 학습(훈련) 단계입니다. 컴파일된 모델을 실제 데이터로 학습시키는 과정입니다.\n\n- X_train_scaled, y_train: 학습에 사용할 입력 데이터와 정답(타겟)\n- epochs=100: 전체 학습 데이터를 최대 100번 반복 학습\n- batch_size=32: 한 번에 32개씩 데이터를 묶어서 가중치 업데이트\n- validation_data: 매 에폭마다 검증 데이터로 성능을 평가 (학습에는 사용 안 됨, 과적합 모니터링용)\n- callbacks=[estop]: 조기 종료(EarlyStopping) 등의 콜백 적용 → 검증 성능이 더 이상 개선되지 않으면 학습 중단\n- verbose=0: 학습 진행 상황 출력 안 함\n\n결과인 history 객체에는 각 에폭별 loss, mae, val_loss, val_mae 값들이 기록되어 학습 곡선을 그릴 때 사용됩니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint('딥러닝 모델 학습 완료')",
    "steps": [
     {
      "line": "history = model.fit(",
      "parts": [
       "history",
       "=",
       "model",
       ".fit("
      ],
      "bank": [
       "history",
       "model",
       ".fit(",
       "="
      ]
     },
     {
      "line": "    X_train_scaled,",
      "parts": [
       "X_train_scaled",
       ","
      ],
      "bank": [
       ",",
       "X_train_scaled",
       ".sum()"
      ]
     },
     {
      "line": "    y_train,",
      "parts": [
       "y_train",
       ","
      ],
      "bank": [
       ",",
       ".mean()",
       "y_train"
      ]
     },
     {
      "line": "    epochs=100,",
      "parts": [
       "epochs",
       "=",
       "100,"
      ],
      "bank": [
       "100,",
       "epochs",
       "="
      ]
     },
     {
      "line": "    batch_size=32,",
      "parts": [
       "batch_size",
       "=",
       "32,"
      ],
      "bank": [
       "32,",
       "=",
       "batch_size"
      ]
     },
     {
      "line": "    validation_data=(X_valid_scaled, y_valid),",
      "parts": [
       "validation_data",
       "=(",
       "X_valid_scaled,",
       "y_valid),"
      ],
      "bank": [
       "X_valid_scaled,",
       "y_valid),",
       "validation_data",
       "=("
      ]
     },
     {
      "line": "    callbacks=[estop],",
      "parts": [
       "callbacks",
       "=[",
       "estop],"
      ],
      "bank": [
       "estop],",
       "callbacks",
       "=["
      ]
     },
     {
      "line": "    verbose=0 )",
      "parts": [
       "verbose",
       "=",
       "0)"
      ],
      "bank": [
       "0)",
       "=",
       "verbose"
      ]
     },
     {
      "line": "print('딥러닝 모델 학습 완료')",
      "parts": [
       "print(",
       "'딥러닝 모델 학습 완료')"
      ],
      "bank": [
       "print(",
       ".mean()",
       "'딥러닝 모델 학습 완료')"
      ]
     }
    ]
   },
   {
    "id": "14-1",
    "prompt": "학습 Loss와 검증 Loss를 하나의 그래프로 시각화하세요.\n- title은 'Model Loss'라고 합니다.\n- xlabel은 'Epoch', ylable은 'Loss'로 설정하세요.",
    "context": "앞서 학습한 딥러닝 모델의 학습 과정을 확인하려 합니다.",
    "solution": "plt.plot(history.history['loss'], label='loss')\nplt.plot(history.history['val_loss'], label='val_loss')\nplt.title('Model Loss')\nplt.xlabel('Epoch')\nplt.ylabel('Loss')\nplt.legend()\nplt.show()",
    "note": "history.history['loss']는 학습 데이터의 손실값이고, history.history['val_loss']는 검증 데이터의 손실값입니다.\n두 값을 함께 시각화하면 학습 과정에서 과적합이 발생했는지 확인할 수 있습니다.",
    "steps": [
     {
      "line": "plt.plot(history.history['loss'], label='loss')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'loss'],",
       "label='loss')"
      ],
      "bank": [
       "'loss'],",
       ".history[",
       ".plot(",
       "plt",
       "history",
       "label='loss')"
      ]
     },
     {
      "line": "plt.plot(history.history['val_loss'], label='val_loss')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'val_loss'],",
       "label='val_loss')"
      ],
      "bank": [
       ".history[",
       "'val_loss'],",
       "label='val_loss')",
       "history",
       ".plot(",
       "plt"
      ]
     },
     {
      "line": "plt.title('Model Loss')",
      "parts": [
       "plt",
       ".title(",
       "'Model Loss')"
      ],
      "bank": [
       ".title(",
       "plt",
       "'Model Loss')"
      ]
     },
     {
      "line": "plt.xlabel('Epoch')",
      "parts": [
       "plt",
       ".xlabel(",
       "'Epoch')"
      ],
      "bank": [
       ".xlabel(",
       "plt",
       "'Epoch')"
      ]
     },
     {
      "line": "plt.ylabel('Loss')",
      "parts": [
       "plt",
       ".ylabel(",
       "'Loss')"
      ],
      "bank": [
       ".ylabel(",
       "'Loss')",
       "plt"
      ]
     },
     {
      "line": "plt.legend()",
      "parts": [
       "plt",
       ".legend()"
      ],
      "bank": [
       "print(",
       ".legend()",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "plt",
       ".count()"
      ]
     }
    ]
   },
   {
    "id": "14-2",
    "prompt": "가장 낮은 검증 Loss와 해당 epoch를 출력하세요.",
    "context": "앞서 학습한 딥러닝 모델의 학습 과정을 확인하려 합니다.",
    "solution": "val_loss_list = history.history['val_loss']\nbest_val_loss = min(val_loss_list)\nbest_epoch = val_loss_list.index(best_val_loss) + 1\n\nprint('최저 검증 Loss:', round(best_val_loss, 4))\nprint('최저 검증 Loss epoch:', best_epoch)",
    "note": "검증 Loss가 가장 낮은 시점은 모델이 검증 데이터에 대해 가장 좋은 성능을 보인 시점입니다.\nEarlyStopping에서 restore_best_weights=True를 설정했기 때문에, 최종 모델은 이 시점의 가중치로 복원됩니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('최저 검증 Loss:', round(best_val_loss, 4))\nprint('최저 검증 Loss epoch:', best_epoch)",
    "steps": [
     {
      "line": "val_loss_list = history.history['val_loss']",
      "parts": [
       "val_loss_list",
       "=",
       "history",
       ".history[",
       "'val_loss']"
      ],
      "bank": [
       "'val_loss']",
       "history",
       ".history[",
       "=",
       "val_loss_list"
      ]
     },
     {
      "line": "best_val_loss = min(val_loss_list)",
      "parts": [
       "best_val_loss",
       "=",
       "min(",
       "val_loss_list)"
      ],
      "bank": [
       "min(",
       "=",
       "best_val_loss",
       "val_loss_list)"
      ]
     },
     {
      "line": "best_epoch = val_loss_list.index(best_val_loss) + 1",
      "parts": [
       "best_epoch",
       "=",
       "val_loss_list",
       ".index(",
       "best_val_loss)",
       "+",
       "1"
      ],
      "bank": [
       "val_loss_list",
       "1",
       "best_val_loss)",
       "+",
       ".index(",
       "best_epoch",
       "="
      ]
     },
     {
      "line": "print('최저 검증 Loss:', round(best_val_loss, 4))",
      "parts": [
       "print(",
       "'최저 검증 Loss:',",
       "round(",
       "best_val_loss,",
       "4))"
      ],
      "bank": [
       "best_val_loss,",
       "print(",
       "'최저 검증 Loss:',",
       "4))",
       "round("
      ]
     },
     {
      "line": "print('최저 검증 Loss epoch:', best_epoch)",
      "parts": [
       "print(",
       "'최저 검증 Loss epoch:',",
       "best_epoch)"
      ],
      "bank": [
       "'최저 검증 Loss epoch:',",
       "print(",
       "best_epoch)"
      ]
     }
    ]
   },
   {
    "id": "14-3",
    "prompt": "딥러닝 모델의 검증 MAE를 평가하세요.",
    "context": "앞서 학습한 딥러닝 모델의 학습 과정을 확인하려 합니다.",
    "solution": "dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 MAE:', round(dl_mae, 4))",
    "note": "model.evaluate()는 학습이 끝난 모델을 검증 데이터로 평가합니다.\nMAE는 실제 체중과 예측 체중의 평균 절대 오차이므로, 체중 예측 문제에서 직관적으로 해석하기 좋은 지표입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 MAE:', round(dl_mae, 4))",
    "steps": [
     {
      "line": "dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)",
      "parts": [
       "dl_loss,",
       "dl_mae=model",
       ".evaluate(",
       "X_valid_scaled,",
       "y_valid,",
       "verbose=0)"
      ],
      "bank": [
       "dl_loss,",
       "dl_mae=model",
       "X_valid_scaled,",
       "y_valid,",
       "verbose=0)",
       ".evaluate("
      ]
     },
     {
      "line": "print('검증 Loss:', round(dl_loss, 4))",
      "parts": [
       "print(",
       "'검증 Loss:',",
       "round(",
       "dl_loss,",
       "4))"
      ],
      "bank": [
       "'검증 Loss:',",
       "print(",
       "round(",
       "4))",
       "dl_loss,"
      ]
     },
     {
      "line": "print('검증 MAE:', round(dl_mae, 4))",
      "parts": [
       "print(",
       "'검증 MAE:',",
       "round(",
       "dl_mae,",
       "4))"
      ],
      "bank": [
       "'검증 MAE:',",
       "4))",
       "print(",
       "dl_mae,",
       "round("
      ]
     }
    ]
   }
  ]
 },
 {
  "n": 2,
  "title": "당뇨 진단 예측",
  "taskType": "이진 분류",
  "filename": "diabetes.csv",
  "questions": [
   {
    "id": "1",
    "prompt": "당뇨 진단 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.\n\n조건은 다음과 같습니다.\n\n- pandas는 pd로 불러오세요.\n- numpy는 np로 불러오세요.\n- matplotlib.pyplot은 plt로 불러오세요.\n- seaborn은 sns로 불러오세요.\n- 경고 메시지는 출력되지 않도록 설정하세요.",
    "context": "",
    "solution": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport warnings\nwarnings.filterwarnings('ignore')",
    "note": "데이터 분석에는 pandas, 수치 연산에는 numpy, 시각화에는 matplotlib과 seaborn을 사용합니다. 경고 메시지는 학습 흐름을 방해할 수 있으므로 warnings.filterwarnings('ignore')로 숨길 수 있습니다.",
    "steps": [
     {
      "line": "import pandas as pd",
      "parts": [
       "import",
       "pandas",
       "as",
       "pd"
      ],
      "bank": [
       "as",
       "pandas",
       "import",
       "pd"
      ]
     },
     {
      "line": "import numpy as np",
      "parts": [
       "import",
       "numpy",
       "as",
       "np"
      ],
      "bank": [
       "np",
       "import",
       "as",
       "numpy"
      ]
     },
     {
      "line": "import matplotlib.pyplot as plt",
      "parts": [
       "import",
       "matplotlib.pyplot",
       "as",
       "plt"
      ],
      "bank": [
       "plt",
       "matplotlib.pyplot",
       "as",
       "import"
      ]
     },
     {
      "line": "import seaborn as sns",
      "parts": [
       "import",
       "seaborn",
       "as",
       "sns"
      ],
      "bank": [
       "import",
       "sns",
       "as",
       "seaborn"
      ]
     },
     {
      "line": "import warnings",
      "parts": [
       "import",
       "warnings"
      ],
      "bank": [
       "import",
       "warnings",
       "print("
      ]
     },
     {
      "line": "warnings.filterwarnings('ignore')",
      "parts": [
       "warnings",
       ".filterwarnings(",
       "'ignore')"
      ],
      "bank": [
       ".filterwarnings(",
       "'ignore')",
       "warnings"
      ]
     }
    ]
   },
   {
    "id": "2",
    "prompt": "diabetes.csv 파일을 불러와 diabetes_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.\n\n조건은 다음과 같습니다.\n\n- pd.read_csv()를 사용하세요.\n- 데이터프레임 변수명은 diabetes_df로 지정하세요.\n- 데이터의 크기를 출력하세요.\n- 컬럼별 결측치 개수를 출력하세요.\n- outcome 컬럼의 클래스별 개수를 출력하세요.",
    "context": "",
    "solution": "diabetes_df = pd.read_csv('diabetes.csv')\nprint('데이터 크기:', diabetes_df.shape)\ndisplay(diabetes_df.head(4))\n\nprint('\\n결측치 개수')\nprint(diabetes_df.isnull().sum())\n\nprint('\\noutcome 분포')\nprint(diabetes_df['outcome'].value_counts())",
    "note": "이 데이터는 800행, 9개 컬럼으로 구성되어 있습니다.\n타깃 변수인 outcome은 정상 0, 당뇨 1을 의미합니다.\n정상 데이터는 470건, 당뇨 데이터는 330건으로 심한 클래스 불균형은 아닙니다.\n결측치는 insulin 컬럼에만 48개 존재합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\ndisplay(diabetes_df.head(4))\n\nprint('\\n결측치 개수')\n# 여기에 답안을 작성하세요.\n\nprint('\\noutcome 분포')\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "diabetes_df = pd.read_csv('diabetes.csv')",
      "parts": [
       "diabetes_df",
       "=",
       "pd",
       ".read_csv(",
       "'diabetes.csv')"
      ],
      "bank": [
       ".read_csv(",
       "=",
       "pd",
       "'diabetes.csv')",
       "diabetes_df"
      ]
     },
     {
      "line": "print('데이터 크기:', diabetes_df.shape)",
      "parts": [
       "print(",
       "'데이터 크기:',",
       "diabetes_df",
       ".shape)"
      ],
      "bank": [
       "print(",
       "'데이터 크기:',",
       ".shape)",
       "diabetes_df"
      ]
     },
     {
      "line": "display(diabetes_df.head(4))",
      "parts": [
       "display(",
       "diabetes_df",
       ".head(",
       "4))"
      ],
      "bank": [
       "display(",
       "4))",
       "diabetes_df",
       ".head("
      ]
     },
     {
      "line": "print('\\n결측치 개수')",
      "parts": [
       "print(",
       "'\\n결측치 개수')"
      ],
      "bank": [
       "'\\n결측치 개수')",
       ".count()",
       "print("
      ]
     },
     {
      "line": "print(diabetes_df.isnull().sum())",
      "parts": [
       "print(",
       "diabetes_df",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "print(",
       ".isnull()",
       "diabetes_df",
       ".sum())"
      ]
     },
     {
      "line": "print('\\noutcome 분포')",
      "parts": [
       "print(",
       "'\\noutcome 분포')"
      ],
      "bank": [
       "print(",
       "print(",
       "'\\noutcome 분포')"
      ]
     },
     {
      "line": "print(diabetes_df['outcome'].value_counts())",
      "parts": [
       "print(",
       "diabetes_df[",
       "'outcome']",
       ".value_counts())"
      ],
      "bank": [
       "'outcome']",
       "print(",
       ".value_counts())",
       "diabetes_df["
      ]
     }
    ]
   },
   {
    "id": "3-1",
    "prompt": "outcome별 glucose 분포를 박스플롯으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.boxplot()을 사용하세요.\n- x축은 outcome, y축은 glucose로 설정하세요.\n- 그래프 제목은 '당뇨 진단 여부에 따른 혈당 분포'로 설정하세요.",
    "context": "당뇨 진단 여부에 따라 혈당 수치가 어떻게 다른지 확인하려 합니다.",
    "solution": "sns.boxplot(data=diabetes_df, x='outcome', y='glucose')\nplt.title('당뇨 진단 여부에 따른 혈당 분포')\nplt.show()",
    "note": "박스플롯은 그룹별 중앙값, 사분위수, 이상치 여부를 확인할 때 사용합니다.",
    "steps": [
     {
      "line": "sns.boxplot(data=diabetes_df, x='outcome', y='glucose')",
      "parts": [
       "sns",
       ".boxplot(",
       "data=diabetes_df,",
       "x='outcome',",
       "y='glucose')"
      ],
      "bank": [
       "x='outcome',",
       "data=diabetes_df,",
       "sns",
       ".boxplot(",
       "y='glucose')"
      ]
     },
     {
      "line": "plt.title('당뇨 진단 여부에 따른 혈당 분포')",
      "parts": [
       "plt",
       ".title(",
       "'당뇨 진단 여부에 따른 혈당 분포')"
      ],
      "bank": [
       ".title(",
       "plt",
       "'당뇨 진단 여부에 따른 혈당 분포')"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       "print(",
       ".show()"
      ]
     }
    ]
   },
   {
    "id": "3-2",
    "prompt": "outcome별 glucose 중앙값을 계산하고, 어느 그룹의 중앙값이 더 높은지 확인하세요.",
    "context": "당뇨 진단 여부에 따라 혈당 수치가 어떻게 다른지 확인하려 합니다.",
    "solution": "glucose_median = diabetes_df.groupby('outcome')['glucose'].median()\nprint(glucose_median)",
    "note": "정상 그룹인 outcome=0의 혈당 중앙값은 109.0이고, 당뇨 그룹인 outcome=1의 혈당 중앙값은 128.5입니다.\n따라서 이 데이터에서는 당뇨 그룹의 혈당 중앙값이 더 높습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(glucose_median)",
    "steps": [
     {
      "line": "glucose_median = diabetes_df.groupby('outcome')['glucose'].median()",
      "parts": [
       "glucose_median",
       "=",
       "diabetes_df",
       ".groupby(",
       "'outcome')[",
       "'glucose']",
       ".median()"
      ],
      "bank": [
       "=",
       ".median()",
       "'outcome')[",
       "diabetes_df",
       "glucose_median",
       "'glucose']",
       ".groupby("
      ]
     },
     {
      "line": "print(glucose_median)",
      "parts": [
       "print(",
       "glucose_median)"
      ],
      "bank": [
       "glucose_median)",
       "print(",
       "print("
      ]
     }
    ]
   },
   {
    "id": "3-3",
    "prompt": "박스플롯만으로 확인하기 어려운 정보를 고르세요.\n다음 중 박스플롯만으로 확인하기 어려운 정보는 무엇인가요?",
    "context": "당뇨 진단 여부에 따라 혈당 수치가 어떻게 다른지 확인하려 합니다.",
    "choices": [
     "데이터의 중앙값",
     "이상치 여부",
     "데이터의 정확한 평균값",
     "데이터의 분포 범위"
    ],
    "correct": 2,
    "note": "박스플롯은 중앙값, 사분위수, 이상치 여부, 대략적인 분포 범위를 확인하는 데 유용합니다.\n하지만 정확한 평균값은 박스플롯만으로 확인하기 어렵습니다."
   },
   {
    "id": "4-1",
    "prompt": "outcome별 bmi 분포를 히스토그램으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.histplot()을 사용하세요.\n- x축은 bmi로 설정하세요.\n- hue='outcome'을 사용하세요.\n- kde=True를 설정하세요.\n- 그래프 제목은 '당뇨 진단 여부에 따른 BMI 분포'로 설정하세요.",
    "context": "당뇨 진단 여부에 따라 BMI 분포가 어떻게 다른지 확인하려 합니다.",
    "solution": "sns.histplot(data=diabetes_df, x='bmi', hue='outcome', kde=True)\nplt.title('당뇨 진단 여부에 따른 BMI 분포')\nplt.show()",
    "note": "히스토그램은 수치형 변수의 분포를 확인할 때 사용합니다.\nhue='outcome'을 사용하면 정상 그룹과 당뇨 그룹의 BMI 분포를 함께 비교할 수 있습니다.",
    "steps": [
     {
      "line": "sns.histplot(data=diabetes_df, x='bmi', hue='outcome', kde=True)",
      "parts": [
       "sns",
       ".histplot(",
       "data=diabetes_df,",
       "x='bmi',",
       "hue='outcome',",
       "kde=True)"
      ],
      "bank": [
       "sns",
       "data=diabetes_df,",
       "kde=True)",
       "x='bmi',",
       ".histplot(",
       "hue='outcome',"
      ]
     },
     {
      "line": "plt.title('당뇨 진단 여부에 따른 BMI 분포')",
      "parts": [
       "plt",
       ".title(",
       "'당뇨 진단 여부에 따른 BMI 분포')"
      ],
      "bank": [
       "'당뇨 진단 여부에 따른 BMI 분포')",
       ".title(",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".sum()",
       ".show()",
       "plt"
      ]
     }
    ]
   },
   {
    "id": "4-2",
    "prompt": "outcome별 BMI 평균과 중앙값을 계산하세요.",
    "context": "당뇨 진단 여부에 따라 BMI 분포가 어떻게 다른지 확인하려 합니다.",
    "solution": "bmi_stat = diabetes_df.groupby('outcome')['bmi'].agg(['mean', 'median'])\nprint(bmi_stat)",
    "note": "당뇨 그룹인 outcome=1의 BMI 평균과 중앙값이 정상 그룹보다 높습니다.\n따라서 이 데이터에서는 BMI가 당뇨 진단 여부와 관련되는 경향이 있다고 볼 수 있습니다.\n다만 이 결과만으로 BMI가 당뇨의 직접적인 원인이라고 단정할 수는 없습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(bmi_stat)",
    "steps": [
     {
      "line": "bmi_stat = diabetes_df.groupby('outcome')['bmi'].agg(['mean', 'median'])",
      "parts": [
       "bmi_stat",
       "=",
       "diabetes_df",
       ".groupby(",
       "'outcome')[",
       "'bmi']",
       ".agg([",
       "'mean',",
       "'median'])"
      ],
      "bank": [
       "'mean',",
       "bmi_stat",
       "'outcome')[",
       "diabetes_df",
       "'median'])",
       ".agg([",
       "=",
       "'bmi']",
       ".groupby("
      ]
     },
     {
      "line": "print(bmi_stat)",
      "parts": [
       "print(",
       "bmi_stat)"
      ],
      "bank": [
       ".mean()",
       "print(",
       "bmi_stat)"
      ]
     }
    ]
   },
   {
    "id": "5",
    "prompt": "insulin 컬럼의 결측치를 중앙값으로 처리하세요.\n\n조건은 다음과 같습니다.\n\n- 결측치 처리 전 insulin 컬럼의 결측치 개수를 출력하세요.\n- insulin 컬럼의 중앙값을 계산하세요.\n- insulin 컬럼의 결측치를 중앙값으로 대체하세요.\n- 결측치 처리 후 전체 결측치 개수를 출력하세요.",
    "context": "",
    "solution": "print('처리 전 insulin 결측치:', diabetes_df['insulin'].isnull().sum())\n\ninsulin_median = diabetes_df['insulin'].median()\nprint('insulin 중앙값:', insulin_median)\n\ndiabetes_df['insulin'] = diabetes_df['insulin'].fillna(insulin_median)\nprint('처리 후 전체 결측치 수:', diabetes_df.isnull().sum().sum())",
    "note": "fillna()는 결측치를 특정 값으로 대체하는 함수입니다.\n수치형 변수에서 이상치의 영향을 줄이고 싶을 때는 평균보다 중앙값을 사용하는 경우가 많습니다.",
    "scaffold": "print('처리 전 insulin 결측치:', diabetes_df['insulin'].isnull().sum())\n\n# 여기에 답안을 작성하세요.\nprint('insulin 중앙값:', insulin_median)\n\n# 여기에 답안을 작성하세요.\nprint('처리 후 전체 결측치 수:', diabetes_df.isnull().sum().sum())",
    "steps": [
     {
      "line": "print('처리 전 insulin 결측치:', diabetes_df['insulin'].isnull().sum())",
      "parts": [
       "print(",
       "'처리 전 insulin 결측치:',",
       "diabetes_df[",
       "'insulin']",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "diabetes_df[",
       "'처리 전 insulin 결측치:',",
       "print(",
       ".sum())",
       ".isnull()",
       "'insulin']"
      ]
     },
     {
      "line": "insulin_median = diabetes_df['insulin'].median()",
      "parts": [
       "insulin_median",
       "=",
       "diabetes_df[",
       "'insulin']",
       ".median()"
      ],
      "bank": [
       "'insulin']",
       "=",
       "diabetes_df[",
       ".median()",
       "insulin_median"
      ]
     },
     {
      "line": "print('insulin 중앙값:', insulin_median)",
      "parts": [
       "print(",
       "'insulin 중앙값:',",
       "insulin_median)"
      ],
      "bank": [
       "insulin_median)",
       "print(",
       "'insulin 중앙값:',"
      ]
     },
     {
      "line": "diabetes_df['insulin'] = diabetes_df['insulin'].fillna(insulin_median)",
      "parts": [
       "diabetes_df[",
       "'insulin']",
       "=",
       "diabetes_df[",
       "'insulin']",
       ".fillna(",
       "insulin_median)"
      ],
      "bank": [
       "=",
       ".fillna(",
       "diabetes_df[",
       "'insulin']",
       "'insulin']",
       "insulin_median)",
       "diabetes_df["
      ]
     },
     {
      "line": "print('처리 후 전체 결측치 수:', diabetes_df.isnull().sum().sum())",
      "parts": [
       "print(",
       "'처리 후 전체 결측치 수:',",
       "diabetes_df",
       ".isnull()",
       ".sum()",
       ".sum())"
      ],
      "bank": [
       "diabetes_df",
       "'처리 후 전체 결측치 수:',",
       ".sum())",
       ".isnull()",
       ".sum()",
       "print("
      ]
     }
    ]
   },
   {
    "id": "6-1",
    "prompt": "상관계수 행렬을 계산하고 Heatmap으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- diabetes_df.corr()를 사용하세요.\n- sns.heatmap()을 사용하세요.\n- annot=True를 설정하세요.\n- 소수점 둘째 자리까지 표시하세요.",
    "context": "수치형 변수와 타깃 변수 outcome의 관계를 확인하려 합니다.",
    "solution": "corr = diabetes_df.corr()\nplt.figure(figsize=(10, 8))\nsns.heatmap(corr, annot=True, fmt='.2f', cmap='coolwarm')\nplt.title('상관계수 Heatmap')\nplt.show()",
    "note": "corr()는 수치형 변수 간 상관계수를 계산합니다.\n상관계수는 -1에서 1 사이의 값을 가지며, 1에 가까울수록 강한 양의 상관관계, -1에 가까울수록 강한 음의 상관관계를 의미합니다.",
    "scaffold": "corr = diabetes_df.corr()\n\n# 여기에 답안을 작성하세요.\n\nplt.title('상관계수 Heatmap')\nplt.show()",
    "steps": [
     {
      "line": "corr = diabetes_df.corr()",
      "parts": [
       "corr",
       "=",
       "diabetes_df",
       ".corr()"
      ],
      "bank": [
       "=",
       "corr",
       ".corr()",
       "diabetes_df"
      ]
     },
     {
      "line": "plt.figure(figsize=(10, 8))",
      "parts": [
       "plt",
       ".figure(",
       "figsize",
       "=(",
       "10,",
       "8))"
      ],
      "bank": [
       ".figure(",
       "10,",
       "plt",
       "8))",
       "=(",
       "figsize"
      ]
     },
     {
      "line": "sns.heatmap(corr, annot=True, fmt='.2f', cmap='coolwarm')",
      "parts": [
       "sns",
       ".heatmap(",
       "corr,",
       "annot=True,",
       "fmt='.2f',",
       "cmap='coolwarm')"
      ],
      "bank": [
       "sns",
       "corr,",
       "annot=True,",
       ".heatmap(",
       "cmap='coolwarm')",
       "fmt='.2f',"
      ]
     },
     {
      "line": "plt.title('상관계수 Heatmap')",
      "parts": [
       "plt",
       ".title(",
       "'상관계수 Heatmap')"
      ],
      "bank": [
       ".title(",
       "'상관계수 Heatmap')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "plt",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "6-2",
    "prompt": "outcome과 가장 상관계수가 높은 변수를 찾으세요.",
    "context": "수치형 변수와 타깃 변수 outcome의 관계를 확인하려 합니다.",
    "solution": "target_corr = corr['outcome'].drop('outcome').sort_values(ascending=False)\nprint(target_corr)",
    "note": "outcome과 가장 높은 양의 상관계수를 보이는 변수는 glucose입니다.\n다만 상관계수가 약 0.21이므로 강한 상관관계라고 보기는 어렵습니다.\n따라서 “혈당이 높을수록 당뇨 진단 여부와 관련되는 경향이 있다” 정도로 조심스럽게 해석하는 것이 적절합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(target_corr)",
    "steps": [
     {
      "line": "target_corr = corr['outcome'].drop('outcome').sort_values(ascending=False)",
      "parts": [
       "target_corr",
       "=",
       "corr[",
       "'outcome']",
       ".drop(",
       "'outcome')",
       ".sort_values(",
       "ascending=False)"
      ],
      "bank": [
       ".sort_values(",
       "=",
       "'outcome')",
       "corr[",
       "ascending=False)",
       "target_corr",
       ".drop(",
       "'outcome']"
      ]
     },
     {
      "line": "print(target_corr)",
      "parts": [
       "print(",
       "target_corr)"
      ],
      "bank": [
       "print(",
       "target_corr)",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "7",
    "prompt": "outcome 컬럼을 타깃 변수로 사용하여 피처와 레이블을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.\n\n조건은 다음과 같습니다.\n\n- outcome 컬럼은 y로 저장하세요.\n- 나머지 컬럼은 X로 저장하세요.\n- train_test_split()을 사용하세요.\n- 검증 데이터 비율은 25%로 설정하세요.\n- random_state=42를 설정하세요.\n- 클래스 비율을 유지하기 위해 stratify=y를 사용하세요.",
    "context": "",
    "solution": "from sklearn.model_selection import train_test_split\n\nX = diabetes_df.drop('outcome', axis=1)\ny = diabetes_df['outcome']\n\nX_train, X_valid, y_train, y_valid = train_test_split(\n    X,\n    y,\n    test_size=0.25,\n    random_state=42,\n    stratify=y )\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "note": "stratify=y를 사용하면 원본 데이터의 클래스 비율을 유지한 상태로 훈련 데이터와 검증 데이터를 나눌 수 있습니다.\n이진 분류 문제에서는 클래스 비율이 한쪽 데이터셋에 치우치지 않도록 stratify를 사용하는 것이 좋습니다.",
    "scaffold": "from sklearn.model_selection import train_test_split\n\n# 여기에 답안을 작성하세요.\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "steps": [
     {
      "line": "from sklearn.model_selection import train_test_split",
      "parts": [
       "from",
       "sklearn.model_selection",
       "import",
       "train_test_split"
      ],
      "bank": [
       "import",
       "from",
       "sklearn.model_selection",
       "train_test_split"
      ]
     },
     {
      "line": "X = diabetes_df.drop('outcome', axis=1)",
      "parts": [
       "X",
       "=",
       "diabetes_df",
       ".drop(",
       "'outcome',",
       "axis=1)"
      ],
      "bank": [
       "diabetes_df",
       ".drop(",
       "X",
       "axis=1)",
       "'outcome',",
       "="
      ]
     },
     {
      "line": "y = diabetes_df['outcome']",
      "parts": [
       "y",
       "=",
       "diabetes_df[",
       "'outcome']"
      ],
      "bank": [
       "=",
       "y",
       "diabetes_df[",
       "'outcome']"
      ]
     },
     {
      "line": "X_train, X_valid, y_train, y_valid = train_test_split(",
      "parts": [
       "X_train,",
       "X_valid,",
       "y_train,",
       "y_valid=train_test_split("
      ],
      "bank": [
       "y_train,",
       "X_train,",
       "X_valid,",
       "y_valid=train_test_split("
      ]
     },
     {
      "line": "    X,",
      "parts": [
       "X",
       ","
      ],
      "bank": [
       ",",
       "X",
       ".count()"
      ]
     },
     {
      "line": "    y,",
      "parts": [
       "y",
       ","
      ],
      "bank": [
       "y",
       ".count()",
       ","
      ]
     },
     {
      "line": "    test_size=0.25,",
      "parts": [
       "test_size",
       "=",
       "0.25,"
      ],
      "bank": [
       "0.25,",
       "=",
       "test_size"
      ]
     },
     {
      "line": "    random_state=42,",
      "parts": [
       "random_state",
       "=",
       "42,"
      ],
      "bank": [
       "42,",
       "random_state",
       "="
      ]
     },
     {
      "line": "    stratify=y )",
      "parts": [
       "stratify",
       "=",
       "y)"
      ],
      "bank": [
       "=",
       "y)",
       "stratify"
      ]
     },
     {
      "line": "print('학습 세트:', X_train.shape)",
      "parts": [
       "print(",
       "'학습 세트:',",
       "X_train",
       ".shape)"
      ],
      "bank": [
       "'학습 세트:',",
       ".shape)",
       "X_train",
       "print("
      ]
     },
     {
      "line": "print('검증 세트:', X_valid.shape)",
      "parts": [
       "print(",
       "'검증 세트:',",
       "X_valid",
       ".shape)"
      ],
      "bank": [
       "X_valid",
       "'검증 세트:',",
       ".shape)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "8-1",
    "prompt": "StandardScaler를 올바르게 적용하세요.\n\n조건은 다음과 같습니다.\n\n- StandardScaler를 import하세요.\n- ss 변수에 StandardScaler() 객체를 생성하세요.\n- 훈련 데이터 X_train에는 fit_transform()을 적용하세요.\n- 검증 데이터 X_valid에는 transform()을 적용하세요.\n- 스케일링 후 훈련 데이터의 전체 평균과 표준편차를 출력하세요.",
    "context": "수치형 변수들의 스케일을 표준화하려 합니다.",
    "solution": "from sklearn.preprocessing import StandardScaler\n\nss = StandardScaler()\n\nX_train = ss.fit_transform(X_train)\nX_valid = ss.transform(X_valid)\n\ntrain_mean = round(X_train.mean(), 4)\ntrain_std = round(X_train.std(), 4)\n\nprint('훈련 데이터 평균:', train_mean)\nprint('훈련 데이터 표준편차:', train_std)",
    "note": "훈련 데이터에는 평균과 표준편차를 학습해야 하므로 fit_transform()을 사용합니다.\n검증 데이터에는 훈련 데이터에서 학습된 기준을 그대로 적용해야 하므로 transform()만 사용합니다.\n검증 데이터에 fit_transform()을 사용하면 검증 데이터의 통계 정보가 반영되어 데이터 누수가 발생할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('훈련 데이터 평균:', train_mean)\nprint('훈련 데이터 표준편차:', train_std)",
    "steps": [
     {
      "line": "from sklearn.preprocessing import StandardScaler",
      "parts": [
       "from",
       "sklearn.preprocessing",
       "import",
       "StandardScaler"
      ],
      "bank": [
       "import",
       "StandardScaler",
       "sklearn.preprocessing",
       "from"
      ]
     },
     {
      "line": "ss = StandardScaler()",
      "parts": [
       "ss",
       "=",
       "StandardScaler()"
      ],
      "bank": [
       "=",
       "StandardScaler()",
       "ss"
      ]
     },
     {
      "line": "X_train = ss.fit_transform(X_train)",
      "parts": [
       "X_train",
       "=",
       "ss",
       ".fit_transform(",
       "X_train)"
      ],
      "bank": [
       ".fit_transform(",
       "=",
       "X_train",
       "X_train)",
       "ss"
      ]
     },
     {
      "line": "X_valid = ss.transform(X_valid)",
      "parts": [
       "X_valid",
       "=",
       "ss",
       ".transform(",
       "X_valid)"
      ],
      "bank": [
       "=",
       "X_valid)",
       "X_valid",
       ".transform(",
       "ss"
      ]
     },
     {
      "line": "train_mean = round(X_train.mean(), 4)",
      "parts": [
       "train_mean",
       "=",
       "round(",
       "X_train",
       ".mean(),",
       "4)"
      ],
      "bank": [
       "train_mean",
       "round(",
       ".mean(),",
       "=",
       "4)",
       "X_train"
      ]
     },
     {
      "line": "train_std = round(X_train.std(), 4)",
      "parts": [
       "train_std",
       "=",
       "round(",
       "X_train",
       ".std(),",
       "4)"
      ],
      "bank": [
       "X_train",
       "=",
       ".std(),",
       "4)",
       "round(",
       "train_std"
      ]
     },
     {
      "line": "print('훈련 데이터 평균:', train_mean)",
      "parts": [
       "print(",
       "'훈련 데이터 평균:',",
       "train_mean)"
      ],
      "bank": [
       "train_mean)",
       "'훈련 데이터 평균:',",
       "print("
      ]
     },
     {
      "line": "print('훈련 데이터 표준편차:', train_std)",
      "parts": [
       "print(",
       "'훈련 데이터 표준편차:',",
       "train_std)"
      ],
      "bank": [
       "'훈련 데이터 표준편차:',",
       "print(",
       "train_std)"
      ]
     }
    ]
   },
   {
    "id": "8-2",
    "prompt": "스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.",
    "context": "수치형 변수들의 스케일을 표준화하려 합니다.",
    "solution": "max_value = round(np.max(X_valid))\nprint(max_value)",
    "note": "StandardScaler는 데이터를 0과 1 사이로 바꾸는 방법이 아닙니다.\n평균을 0, 표준편차를 1로 맞추는 표준화 방법이므로 변환 후에도 1보다 큰 값이 나올 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint(max_value)",
    "steps": [
     {
      "line": "max_value = round(np.max(X_valid))",
      "parts": [
       "max_value",
       "=",
       "round(",
       "np",
       ".max(",
       "X_valid))"
      ],
      "bank": [
       "np",
       "round(",
       ".max(",
       "X_valid))",
       "max_value",
       "="
      ]
     },
     {
      "line": "print(max_value)",
      "parts": [
       "print(",
       "max_value)"
      ],
      "bank": [
       "print(",
       ".sum()",
       "max_value)"
      ]
     }
    ]
   },
   {
    "id": "9-1",
    "prompt": "LogisticRegression 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- 모델은 model_lr 변수에 저장하세요.\n- max_iter=1000을 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train, y_train을 사용하세요.",
    "context": "당뇨 진단 여부를 예측하기 위해 두 개의 분류 모델을 학습하세요.",
    "solution": "from sklearn.linear_model import LogisticRegression\n\nmodel_lr = LogisticRegression(max_iter=1000, random_state=42)\nmodel_lr.fit(X_train, y_train)\nprint('LR 학습 완료')",
    "note": "LogisticRegression은 이름에 회귀가 포함되어 있지만, 이진 분류 문제에 자주 사용되는 모델입니다.",
    "scaffold": "from sklearn.linear_model import LogisticRegression\n\n# 여기에 답안을 작성하세요.\n\nprint('LR 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.linear_model import LogisticRegression",
      "parts": [
       "from",
       "sklearn.linear_model",
       "import",
       "LogisticRegression"
      ],
      "bank": [
       "LogisticRegression",
       "from",
       "sklearn.linear_model",
       "import"
      ]
     },
     {
      "line": "model_lr = LogisticRegression(max_iter=1000, random_state=42)",
      "parts": [
       "model_lr",
       "=",
       "LogisticRegression(",
       "max_iter=1000,",
       "random_state=42)"
      ],
      "bank": [
       "model_lr",
       "LogisticRegression(",
       "=",
       "random_state=42)",
       "max_iter=1000,"
      ]
     },
     {
      "line": "model_lr.fit(X_train, y_train)",
      "parts": [
       "model_lr",
       ".fit(",
       "X_train,",
       "y_train)"
      ],
      "bank": [
       "y_train)",
       "model_lr",
       "X_train,",
       ".fit("
      ]
     },
     {
      "line": "print('LR 학습 완료')",
      "parts": [
       "print(",
       "'LR 학습 완료')"
      ],
      "bank": [
       "print(",
       "'LR 학습 완료')",
       "print("
      ]
     }
    ]
   },
   {
    "id": "9-2",
    "prompt": "RandomForestClassifier 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- RandomForestClassifier를 임포트하세요.\n- 모델은 model_rf 변수에 저장하세요.\n- n_estimators=100을 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train, y_train을 사용하세요.",
    "context": "당뇨 진단 여부를 예측하기 위해 두 개의 분류 모델을 학습하세요.",
    "solution": "from sklearn.ensemble import RandomForestClassifier\n\nmodel_rf = RandomForestClassifier(n_estimators=100, random_state=42)\nmodel_rf.fit(X_train, y_train)\nprint('RF 학습 완료')",
    "note": "RandomForestClassifier는 여러 개의 결정 트리를 조합하여 예측하는 앙상블 분류 모델입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('RF 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.ensemble import RandomForestClassifier",
      "parts": [
       "from",
       "sklearn.ensemble",
       "import",
       "RandomForestClassifier"
      ],
      "bank": [
       "import",
       "from",
       "sklearn.ensemble",
       "RandomForestClassifier"
      ]
     },
     {
      "line": "model_rf = RandomForestClassifier(n_estimators=100, random_state=42)",
      "parts": [
       "model_rf",
       "=",
       "RandomForestClassifier(",
       "n_estimators=100,",
       "random_state=42)"
      ],
      "bank": [
       "=",
       "RandomForestClassifier(",
       "model_rf",
       "random_state=42)",
       "n_estimators=100,"
      ]
     },
     {
      "line": "model_rf.fit(X_train, y_train)",
      "parts": [
       "model_rf",
       ".fit(",
       "X_train,",
       "y_train)"
      ],
      "bank": [
       "model_rf",
       ".fit(",
       "y_train)",
       "X_train,"
      ]
     },
     {
      "line": "print('RF 학습 완료')",
      "parts": [
       "print(",
       "'RF 학습 완료')"
      ],
      "bank": [
       "print(",
       ".mean()",
       "'RF 학습 완료')"
      ]
     }
    ]
   },
   {
    "id": "10-1",
    "prompt": "LogisticRegression과 RandomForestClassifier의 Accuracy를 계산하세요.\n\n조건은 다음과 같습니다.\n\n- 필요한 모듈을 임포트하세요.\n- accuracy_score를 사용하세요.\n- 검증 데이터 X_valid를 사용하여 예측하세요.\n- 두 모델의 Accuracy를 소수점 넷째 자리까지 출력하세요.",
    "context": "앞서 학습한 두 모델의 Accuracy를 계산하고 비교하세요.",
    "solution": "from sklearn.metrics import accuracy_score\n\ny_pred_lr = model_lr.predict(X_valid)\ny_pred_rf = model_rf.predict(X_valid)\n\nlr_acc = accuracy_score(y_valid, y_pred_lr)\nrf_acc = accuracy_score(y_valid, y_pred_rf)\n\nprint(f'LR Accuracy: {lr_acc:.4f}')\nprint(f'RF Accuracy: {rf_acc:.4f}')",
    "note": "accuracy_score()는 전체 검증 데이터 중 예측이 맞은 비율을 계산합니다.\n이 결과에서는 LogisticRegression의 Accuracy가 RandomForestClassifier보다 약간 높습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint(f'LR Accuracy: {lr_acc:.4f}')\nprint(f'RF Accuracy: {rf_acc:.4f}')",
    "steps": [
     {
      "line": "from sklearn.metrics import accuracy_score",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "accuracy_score"
      ],
      "bank": [
       "sklearn.metrics",
       "import",
       "accuracy_score",
       "from"
      ]
     },
     {
      "line": "y_pred_lr = model_lr.predict(X_valid)",
      "parts": [
       "y_pred_lr",
       "=",
       "model_lr",
       ".predict(",
       "X_valid)"
      ],
      "bank": [
       ".predict(",
       "y_pred_lr",
       "=",
       "model_lr",
       "X_valid)"
      ]
     },
     {
      "line": "y_pred_rf = model_rf.predict(X_valid)",
      "parts": [
       "y_pred_rf",
       "=",
       "model_rf",
       ".predict(",
       "X_valid)"
      ],
      "bank": [
       ".predict(",
       "=",
       "X_valid)",
       "y_pred_rf",
       "model_rf"
      ]
     },
     {
      "line": "lr_acc = accuracy_score(y_valid, y_pred_lr)",
      "parts": [
       "lr_acc",
       "=",
       "accuracy_score(",
       "y_valid,",
       "y_pred_lr)"
      ],
      "bank": [
       "=",
       "accuracy_score(",
       "lr_acc",
       "y_valid,",
       "y_pred_lr)"
      ]
     },
     {
      "line": "rf_acc = accuracy_score(y_valid, y_pred_rf)",
      "parts": [
       "rf_acc",
       "=",
       "accuracy_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "accuracy_score(",
       "y_valid,",
       "rf_acc",
       "=",
       "y_pred_rf)"
      ]
     },
     {
      "line": "print(f'LR Accuracy: {lr_acc:.4f}')",
      "parts": [
       "print(",
       "f'LR Accuracy: {lr_acc:.4f}')"
      ],
      "bank": [
       "print(",
       "f'LR Accuracy: {lr_acc:.4f}')",
       "print("
      ]
     },
     {
      "line": "print(f'RF Accuracy: {rf_acc:.4f}')",
      "parts": [
       "print(",
       "f'RF Accuracy: {rf_acc:.4f}')"
      ],
      "bank": [
       "print(",
       "f'RF Accuracy: {rf_acc:.4f}')",
       "print("
      ]
     }
    ]
   },
   {
    "id": "10-2",
    "prompt": "Accuracy 기준으로 더 우수한 모델을 출력하고, Accuracy만으로 평가할 때의 한계를 설명하세요.",
    "context": "앞서 학습한 두 모델의 Accuracy를 계산하고 비교하세요.",
    "choices": [
     "LogisticRegression이 더 높습니다. 클래스 불균형과 오류 유형을 Accuracy만으로 파악하기 어렵습니다.",
     "RandomForestClassifier가 더 높습니다. 클래스 불균형과 오류 유형을 Accuracy만으로 파악하기 어렵습니다.",
     "LogisticRegression이 더 높습니다. Accuracy만 알면 양성 클래스의 Recall도 알 수 있습니다."
    ],
    "correct": 0,
    "note": "Accuracy 기준으로는 LogisticRegression 모델이 더 우수합니다.\n하지만 당뇨 진단 예측에서는 전체 정확도만 보는 것이 충분하지 않습니다.\n실제 당뇨 환자를 정상으로 잘못 예측하는 경우가 중요할 수 있으므로 Recall, F1-score 같은 지표도 함께 확인해야 합니다.\n\naccuracy만으로 모델을 평가할 때의 주요 한계\n- 클래스 불균형 문제: 데이터에서 한 클래스가 압도적으로 많을 경우, 모델이 무조건 다수 클래스로만 예측해도 accuracy가 높게 나올 수 있습니다. 예를 들어 양성 비율이 5%인 질병 예측 문제에서, 모든 샘플을 음성으로 예측해도 accuracy는 95%가 됩니다. 하지만 이 모델은 실제로 아무 의미가 없습니다.\n\n- 오류 유형을 구분하지 못함: accuracy는 전체 맞춘 비율만 보여줄 뿐, False Positive(거짓 양성)와 False Negative(거짓 음성)를 구분하지 않습니다. 의료 진단처럼 두 오류의 비용이 크게 다른 상황(질병을 놓치는 것이 오진보다 훨씬 위험한 경우)에서는 accuracy만으로는 모델의 실질적 위험성을 알 수 없습니다.",
    "output": "LR Accuracy: 0.7050\nRF Accuracy: 0.6900"
   },
   {
    "id": "11-1",
    "prompt": "특성 중요도를 DataFrame으로 정리하세요.\n\n조건은 다음과 같습니다.\n\n- 변수명은 X의 컬럼명을 사용하세요.\n- 중요도는 model_rf.feature_importances_를 사용하세요.\n- 중요도 기준으로 내림차순 정렬하세요.\n- 상위 5개 변수를 출력하세요.",
    "context": "RandomForest 모델이 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "fi = pd.DataFrame({\n    'feature': X.columns,\n    'importance': model_rf.feature_importances_ })\nfi = fi.sort_values('importance', ascending=False)\nfi.head()",
    "note": "RandomForest의 feature_importances_는 모델 예측에 각 변수가 얼마나 기여했는지를 나타냅니다.\n이 모델에서는 glucose, bmi, diabetes_pedigree, age 등이 상대적으로 중요한 변수로 나타납니다.",
    "steps": [
     {
      "line": "fi = pd.DataFrame({",
      "parts": [
       "fi",
       "=",
       "pd",
       ".DataFrame(",
       "{"
      ],
      "bank": [
       "=",
       "{",
       "fi",
       ".DataFrame(",
       "pd"
      ]
     },
     {
      "line": "    'feature': X.columns,",
      "parts": [
       "'feature':",
       "X",
       ".columns,"
      ],
      "bank": [
       "X",
       ".columns,",
       "'feature':"
      ]
     },
     {
      "line": "    'importance': model_rf.feature_importances_ })",
      "parts": [
       "'importance':",
       "model_rf",
       ".feature_importances_})"
      ],
      "bank": [
       ".feature_importances_})",
       "'importance':",
       "model_rf"
      ]
     },
     {
      "line": "fi = fi.sort_values('importance', ascending=False)",
      "parts": [
       "fi",
       "=",
       "fi",
       ".sort_values(",
       "'importance',",
       "ascending=False)"
      ],
      "bank": [
       "=",
       "fi",
       "ascending=False)",
       "fi",
       ".sort_values(",
       "'importance',"
      ]
     },
     {
      "line": "fi.head()",
      "parts": [
       "fi",
       ".head()"
      ],
      "bank": [
       ".head()",
       ".count()",
       "fi"
      ]
     }
    ]
   },
   {
    "id": "11-2",
    "prompt": "특성 중요도를 수평 막대그래프로 시각화하세요.\n- x는 importance, y는 features\n- 그래프의 제목은 'RandomForest 특성 중요도'라고 합니다.",
    "context": "RandomForest 모델이 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "sns.barplot(data=fi, x='importance', y='feature')\nplt.title('RandomForest 특성 중요도')\nplt.show()",
    "note": "수평 막대그래프를 사용하면 어떤 변수가 모델 예측에 상대적으로 큰 영향을 주었는지 쉽게 비교할 수 있습니다.\n단, 특성 중요도는 모델 내부 기준의 중요도이며 인과관계를 의미하지는 않습니다.",
    "steps": [
     {
      "line": "sns.barplot(data=fi, x='importance', y='feature')",
      "parts": [
       "sns",
       ".barplot(",
       "data=fi,",
       "x='importance',",
       "y='feature')"
      ],
      "bank": [
       "x='importance',",
       ".barplot(",
       "y='feature')",
       "sns",
       "data=fi,"
      ]
     },
     {
      "line": "plt.title('RandomForest 특성 중요도')",
      "parts": [
       "plt",
       ".title(",
       "'RandomForest 특성 중요도')"
      ],
      "bank": [
       ".title(",
       "'RandomForest 특성 중요도')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".count()",
       "plt",
       ".show()"
      ]
     }
    ]
   },
   {
    "id": "12-1",
    "prompt": "RandomForest 모델의 혼동 행렬을 계산하세요.\n\n조건은 다음과 같습니다.\n\n- confusion_matrix를 사용하세요.\n- 실제값은 y_valid, 예측값은 y_pred_rf를 사용하세요.\n- 결과를 DataFrame으로 변환하세요.\n- 행은 실제값, 열은 예측값을 의미하도록 인덱스와 컬럼명을 지정하세요.",
    "context": "RandomForest 모델의 예측 결과를 혼동 행렬로 확인하고, 당뇨 클래스 기준 성능을 평가하세요.",
    "solution": "from sklearn.metrics import confusion_matrix\n\ncm = confusion_matrix(y_valid, y_pred_rf)\ncm_df = pd.DataFrame(\n    cm,\n    index=['실제 정상(0)', '실제 당뇨(1)'],\n    columns=['예측 정상(0)', '예측 당뇨(1)'] )\n\ncm_df",
    "note": "이 혼동 행렬은 RandomForest 모델의 예측 결과를 실제값과 비교한 것입니다.\n\n- 실제 정상인데 정상으로 맞힌 경우: 95건\n- 실제 정상인데 당뇨로 잘못 예측한 경우: 23건\n- 실제 당뇨인데 정상으로 잘못 예측한 경우: 39건\n- 실제 당뇨인데 당뇨로 맞힌 경우: 43건\n\n당뇨 예측 문제에서는 실제 당뇨 환자를 정상으로 잘못 예측하는 경우, 즉 FN(False Negative)이 중요합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\ncm_df",
    "steps": [
     {
      "line": "from sklearn.metrics import confusion_matrix",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "confusion_matrix"
      ],
      "bank": [
       "confusion_matrix",
       "import",
       "from",
       "sklearn.metrics"
      ]
     },
     {
      "line": "cm = confusion_matrix(y_valid, y_pred_rf)",
      "parts": [
       "cm",
       "=",
       "confusion_matrix(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "cm",
       "=",
       "y_valid,",
       "confusion_matrix(",
       "y_pred_rf)"
      ]
     },
     {
      "line": "cm_df = pd.DataFrame(",
      "parts": [
       "cm_df",
       "=",
       "pd",
       ".DataFrame("
      ],
      "bank": [
       "=",
       "pd",
       "cm_df",
       ".DataFrame("
      ]
     },
     {
      "line": "    cm,",
      "parts": [
       "cm",
       ","
      ],
      "bank": [
       "cm",
       ",",
       "print("
      ]
     },
     {
      "line": "    index=['실제 정상(0)', '실제 당뇨(1)'],",
      "parts": [
       "index",
       "=[",
       "'실제 정상(0)',",
       "'실제 당뇨(1)'],"
      ],
      "bank": [
       "'실제 당뇨(1)'],",
       "'실제 정상(0)',",
       "=[",
       "index"
      ]
     },
     {
      "line": "    columns=['예측 정상(0)', '예측 당뇨(1)'] )",
      "parts": [
       "columns",
       "=[",
       "'예측 정상(0)',",
       "'예측 당뇨(1)'])"
      ],
      "bank": [
       "=[",
       "'예측 당뇨(1)'])",
       "'예측 정상(0)',",
       "columns"
      ]
     },
     {
      "line": "cm_df",
      "parts": [
       "cm_df"
      ],
      "bank": [
       "cm_df",
       "y"
      ]
     }
    ]
   },
   {
    "id": "12-2",
    "prompt": "당뇨 클래스 기준 Precision, Recall, F1-score를 계산하세요.\n\n조건은 다음과 같습니다.\n\n- 당뇨 클래스 1을 기준으로 계산하세요.\n- precision_score, recall_score, f1_score를 사용하세요.\n- 각 지표는 소수점 넷째 자리까지 출력하세요.",
    "context": "RandomForest 모델의 예측 결과를 혼동 행렬로 확인하고, 당뇨 클래스 기준 성능을 평가하세요.",
    "solution": "from sklearn.metrics import precision_score, recall_score, f1_score\n\nprecision = precision_score(y_valid, y_pred_rf)\nrecall = recall_score(y_valid, y_pred_rf)\nf1 = f1_score(y_valid, y_pred_rf)\n\nprecision = round(precision, 4)\nrecall = round(recall, 4)\nf1 = round(f1, 4)\n\nprint('Precision:', precision)\nprint('Recall:', recall)\nprint('F1-score:', f1)",
    "note": "Precision은 모델이 당뇨라고 예측한 사람 중 실제 당뇨 환자의 비율입니다.\nRecall은 실제 당뇨 환자 중 모델이 당뇨라고 맞힌 비율입니다.\n당뇨 환자를 놓치지 않는 것이 중요한 상황이라면 Recall을 특히 중요하게 봐야 합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('Precision:', precision)\nprint('Recall:', recall)\nprint('F1-score:', f1)",
    "steps": [
     {
      "line": "from sklearn.metrics import precision_score, recall_score, f1_score",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "precision_score,",
       "recall_score,",
       "f1_score"
      ],
      "bank": [
       "recall_score,",
       "sklearn.metrics",
       "import",
       "precision_score,",
       "f1_score",
       "from"
      ]
     },
     {
      "line": "precision = precision_score(y_valid, y_pred_rf)",
      "parts": [
       "precision",
       "=",
       "precision_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "y_pred_rf)",
       "precision_score(",
       "precision",
       "=",
       "y_valid,"
      ]
     },
     {
      "line": "recall = recall_score(y_valid, y_pred_rf)",
      "parts": [
       "recall",
       "=",
       "recall_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "=",
       "recall_score(",
       "recall",
       "y_pred_rf)",
       "y_valid,"
      ]
     },
     {
      "line": "f1 = f1_score(y_valid, y_pred_rf)",
      "parts": [
       "f1",
       "=",
       "f1_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "=",
       "y_pred_rf)",
       "f1",
       "f1_score(",
       "y_valid,"
      ]
     },
     {
      "line": "precision = round(precision, 4)",
      "parts": [
       "precision",
       "=",
       "round(",
       "precision,",
       "4)"
      ],
      "bank": [
       "4)",
       "round(",
       "precision,",
       "=",
       "precision"
      ]
     },
     {
      "line": "recall = round(recall, 4)",
      "parts": [
       "recall",
       "=",
       "round(",
       "recall,",
       "4)"
      ],
      "bank": [
       "=",
       "round(",
       "recall,",
       "4)",
       "recall"
      ]
     },
     {
      "line": "f1 = round(f1, 4)",
      "parts": [
       "f1",
       "=",
       "round(",
       "f1,",
       "4)"
      ],
      "bank": [
       "4)",
       "f1",
       "round(",
       "f1,",
       "="
      ]
     },
     {
      "line": "print('Precision:', precision)",
      "parts": [
       "print(",
       "'Precision:',",
       "precision)"
      ],
      "bank": [
       "precision)",
       "print(",
       "'Precision:',"
      ]
     },
     {
      "line": "print('Recall:', recall)",
      "parts": [
       "print(",
       "'Recall:',",
       "recall)"
      ],
      "bank": [
       "'Recall:',",
       "recall)",
       "print("
      ]
     },
     {
      "line": "print('F1-score:', f1)",
      "parts": [
       "print(",
       "'F1-score:',",
       "f1)"
      ],
      "bank": [
       "'F1-score:',",
       "print(",
       "f1)"
      ]
     }
    ]
   },
   {
    "id": "13-1",
    "prompt": "딥러닝 이진 분류 모델을 정의하고 학습 설정을 준비하세요.\n\n조건은 다음과 같습니다.\n\n- Sequential 모델을 사용하세요.\n- 난수의 시드를 고정(42)하세요.\n- 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.\n- Dropout(0.3)을 추가하세요.\n- 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.\n- 출력층은 Dense(1, activation='sigmoid')로 구성하세요.\n- EarlyStopping을 사용하세요.",
    "context": "TensorFlow Keras를 사용하여 당뇨 진단 여부를 예측하는 딥러닝 이진 분류 모델을 구성하세요.",
    "solution": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\nfrom tensorflow.keras.callbacks import EarlyStopping\n\ntf.random.set_seed(42)\n\nmodel = Sequential([\n    Dense(64, activation='relu', input_shape=(X_train.shape[1],)),\n    Dropout(0.3),\n    Dense(32, activation='relu'),\n    Dense(1, activation='sigmoid') ])\n\nestop = EarlyStopping(\n    monitor='val_loss',\n    patience=14,\n    restore_best_weights=True )",
    "note": "딥러닝 이진 분류 모델을 정의하고 학습 설정을 준비하는 단계입니다.\n- tf.random.set_seed(42): 난수 시드를 고정하여 가중치 초기화 등의 무작위성을 통제, 결과를 재현 가능하게 만듭니다.\n- 모델 구조 (Sequential): ReLU는 은닉층에서 비선형성을 부여하는 활성화 함수이고, sigmoid는 출력을 확률로 변환해 이진 분류(0 또는 1)에 사용됩니다.\n    - Dense(64, activation='relu', input_shape=(X_train.shape[1],)): 입력층 겸 첫 번째 은닉층, 64개 뉴런\n    - Dropout(0.3): 학습 시 뉴런의 30%를 랜덤하게 비활성화 → 과적합 방지\n    - Dense(32, activation='relu'): 두 번째 은닉층, 32개 뉴런\n    - Dense(1, activation='sigmoid'): 출력층, 0~1 사이 확률값 출력 → 이진 분류\n- EarlyStopping: 과적합을 방지하면서도 가장 성능이 좋았던 모델 상태를 유지하기 위한 콜백 설정입니다.\n    - monitor='val_loss': 검증 손실(val_loss)을 기준으로 모니터링\n    - patience=14: 14 에폭 동안 val_loss가 개선되지 않으면 학습 중단\n    - restore_best_weights=True: 학습 종료 시, val_loss가 가장 낮았던 시점의 가중치로 모델을 복원\n\n이 문제는 정상과 당뇨를 구분하는 이진 분류 문제입니다.\n따라서 출력층은 1개의 노드를 사용하고, 활성화 함수는 0과 1 사이의 확률을 출력하는 sigmoid를 사용합니다.\nEarlyStopping은 검증 손실이 더 이상 개선되지 않을 때 학습을 조기에 중단하여 과적합을 줄이는 데 도움을 줍니다.",
    "scaffold": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\n\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "import tensorflow as tf",
      "parts": [
       "import",
       "tensorflow",
       "as",
       "tf"
      ],
      "bank": [
       "tensorflow",
       "as",
       "tf",
       "import"
      ]
     },
     {
      "line": "from tensorflow.keras.models import Sequential",
      "parts": [
       "from",
       "tensorflow.keras.models",
       "import",
       "Sequential"
      ],
      "bank": [
       "import",
       "Sequential",
       "from",
       "tensorflow.keras.models"
      ]
     },
     {
      "line": "from tensorflow.keras.layers import Dense, Dropout",
      "parts": [
       "from",
       "tensorflow.keras.layers",
       "import",
       "Dense,",
       "Dropout"
      ],
      "bank": [
       "Dropout",
       "tensorflow.keras.layers",
       "Dense,",
       "import",
       "from"
      ]
     },
     {
      "line": "from tensorflow.keras.callbacks import EarlyStopping",
      "parts": [
       "from",
       "tensorflow.keras.callbacks",
       "import",
       "EarlyStopping"
      ],
      "bank": [
       "tensorflow.keras.callbacks",
       "EarlyStopping",
       "from",
       "import"
      ]
     },
     {
      "line": "tf.random.set_seed(42)",
      "parts": [
       "tf",
       ".random",
       ".set_seed(",
       "42)"
      ],
      "bank": [
       "tf",
       ".random",
       "42)",
       ".set_seed("
      ]
     },
     {
      "line": "model = Sequential([",
      "parts": [
       "model",
       "=",
       "Sequential(["
      ],
      "bank": [
       "Sequential([",
       "=",
       "model"
      ]
     },
     {
      "line": "    Dense(64, activation='relu', input_shape=(X_train.shape[1],)),",
      "parts": [
       "Dense(",
       "64,",
       "activation='relu',",
       "input_shape",
       "=(",
       "X_train",
       ".shape[",
       "1],)),"
      ],
      "bank": [
       "64,",
       "input_shape",
       ".shape[",
       "Dense(",
       "activation='relu',",
       "X_train",
       "=(",
       "1],)),"
      ]
     },
     {
      "line": "    Dropout(0.3),",
      "parts": [
       "Dropout(",
       "0.3),"
      ],
      "bank": [
       "Dropout(",
       ".count()",
       "0.3),"
      ]
     },
     {
      "line": "    Dense(32, activation='relu'),",
      "parts": [
       "Dense(",
       "32,",
       "activation",
       "=",
       "'relu'),"
      ],
      "bank": [
       "32,",
       "'relu'),",
       "activation",
       "=",
       "Dense("
      ]
     },
     {
      "line": "    Dense(1, activation='sigmoid') ])",
      "parts": [
       "Dense(",
       "1,",
       "activation",
       "=",
       "'sigmoid')])"
      ],
      "bank": [
       "Dense(",
       "'sigmoid')])",
       "1,",
       "=",
       "activation"
      ]
     },
     {
      "line": "estop = EarlyStopping(",
      "parts": [
       "estop",
       "=",
       "EarlyStopping("
      ],
      "bank": [
       "=",
       "EarlyStopping(",
       "estop"
      ]
     },
     {
      "line": "    monitor='val_loss',",
      "parts": [
       "monitor",
       "=",
       "'val_loss',"
      ],
      "bank": [
       "=",
       "monitor",
       "'val_loss',"
      ]
     },
     {
      "line": "    patience=14,",
      "parts": [
       "patience",
       "=",
       "14,"
      ],
      "bank": [
       "14,",
       "patience",
       "="
      ]
     },
     {
      "line": "    restore_best_weights=True )",
      "parts": [
       "restore_best_weights",
       "=",
       "True)"
      ],
      "bank": [
       "True)",
       "=",
       "restore_best_weights"
      ]
     }
    ]
   },
   {
    "id": "13-2",
    "prompt": "이진 분류 모델을 컴파일하고 학습시키세요.\n\n조건은 다음과 같습니다.\n- monitor='val_loss', patience=14, restore_best_weights=True로 설정하세요.\n- 손실 함수는 binary_crossentropy를 사용하세요.\n- 옵티마이저는 adam을 사용하세요.\n- 평가지표는 accuracy를 사용하세요.\n- 학습데이터와정답은 X_train, y_train 입니다.\n- 최대 50번 반복 학습하고, 32개 단위로 묶어 가중치를 업데이트 합니다.\n- 매 epoch마다 검증 성능을 평가합니다.\n- val_loss 기준 14 epoch 개선이 없으면 조기 종료, 최적 가중치를 복원합니다.\n- 학습 로그를 출력하지 않습니다.",
    "context": "TensorFlow Keras를 사용하여 당뇨 진단 여부를 예측하는 딥러닝 이진 분류 모델을 구성하세요.",
    "solution": "model.compile(\n    optimizer='adam',\n    loss='binary_crossentropy',\n    metrics=['accuracy'] )\n\nhistory = model.fit(\n    X_train,\n    y_train,\n    epochs=50,\n    batch_size=32,\n    validation_data=(X_valid, y_valid),\n    callbacks=[estop],\n    verbose=0 )\n\nprint('딥러닝 모델 학습 완료')",
    "note": "이진 분류 모델을 컴파일하고 학습시키는 단계입니다.\n- model.compile()\n    - optimizer='adam': Adam 알고리즘으로 가중치 업데이트\n    - loss='binary_crossentropy': 이진 분류에 적합한 손실 함수 (sigmoid 출력과 짝을 이룸)\n    - metrics=['accuracy']: 학습/검증 과정에서 정확도를 모니터링\n- model.fit()\n    - X_train, y_train: 학습 데이터와 정답\n    - epochs=50: 최대 50번 반복 학습\n    - batch_size=32: 32개 단위로 묶어 가중치 업데이트\n    - validation_data=(X_valid, y_valid): 매 epoch마다 검증 성능 평가\n    - callbacks=[estop]: val_loss 기준 14 epoch 개선이 없으면 조기 종료, 최적 가중치 복원\n    - verbose=0: 학습 로그 출력 안 함\n\n학습이 끝나면 history 객체에 epoch별 loss, accuracy, val_loss, val_accuracy가 저장되며, 이를 통해 학습 곡선(과적합 여부 등)을 시각화할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint('딥러닝 모델 학습 완료')",
    "steps": [
     {
      "line": "model.compile(",
      "parts": [
       "model",
       ".compile("
      ],
      "bank": [
       "model",
       "print(",
       ".compile("
      ]
     },
     {
      "line": "    optimizer='adam',",
      "parts": [
       "optimizer",
       "=",
       "'adam',"
      ],
      "bank": [
       "=",
       "'adam',",
       "optimizer"
      ]
     },
     {
      "line": "    loss='binary_crossentropy',",
      "parts": [
       "loss",
       "=",
       "'binary_crossentropy',"
      ],
      "bank": [
       "=",
       "'binary_crossentropy',",
       "loss"
      ]
     },
     {
      "line": "    metrics=['accuracy'] )",
      "parts": [
       "metrics",
       "=[",
       "'accuracy'])"
      ],
      "bank": [
       "=[",
       "'accuracy'])",
       "metrics"
      ]
     },
     {
      "line": "history = model.fit(",
      "parts": [
       "history",
       "=",
       "model",
       ".fit("
      ],
      "bank": [
       "=",
       "model",
       ".fit(",
       "history"
      ]
     },
     {
      "line": "    X_train,",
      "parts": [
       "X_train",
       ","
      ],
      "bank": [
       ".sum()",
       "X_train",
       ","
      ]
     },
     {
      "line": "    y_train,",
      "parts": [
       "y_train",
       ","
      ],
      "bank": [
       ",",
       "y_train",
       ".count()"
      ]
     },
     {
      "line": "    epochs=50,",
      "parts": [
       "epochs",
       "=",
       "50,"
      ],
      "bank": [
       "50,",
       "epochs",
       "="
      ]
     },
     {
      "line": "    batch_size=32,",
      "parts": [
       "batch_size",
       "=",
       "32,"
      ],
      "bank": [
       "32,",
       "=",
       "batch_size"
      ]
     },
     {
      "line": "    validation_data=(X_valid, y_valid),",
      "parts": [
       "validation_data",
       "=(",
       "X_valid,",
       "y_valid),"
      ],
      "bank": [
       "validation_data",
       "y_valid),",
       "=(",
       "X_valid,"
      ]
     },
     {
      "line": "    callbacks=[estop],",
      "parts": [
       "callbacks",
       "=[",
       "estop],"
      ],
      "bank": [
       "estop],",
       "callbacks",
       "=["
      ]
     },
     {
      "line": "    verbose=0 )",
      "parts": [
       "verbose",
       "=",
       "0)"
      ],
      "bank": [
       "=",
       "verbose",
       "0)"
      ]
     },
     {
      "line": "print('딥러닝 모델 학습 완료')",
      "parts": [
       "print(",
       "'딥러닝 모델 학습 완료')"
      ],
      "bank": [
       ".sum()",
       "print(",
       "'딥러닝 모델 학습 완료')"
      ]
     }
    ]
   },
   {
    "id": "14-1",
    "prompt": "학습 Accuracy와 검증 Accuracy를 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- 학습 Accuracy와 검증 Accuracy를 하나의 그래프에 함께 표시하세요.\n- 범례는 각각 'train accuracy', 'validation accuracy'로 표시하세요.\n- 그래프 제목은 'Model Accuracy'로 설정하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "plt.plot(history.history['accuracy'], label='train accuracy')\nplt.plot(history.history['val_accuracy'], label='validation accuracy')\nplt.title('Model Accuracy')\nplt.xlabel('Epoch')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()",
    "note": "학습 정확도와 검증 정확도를 함께 시각화하면 모델이 학습 데이터에만 과도하게 맞춰지고 있는지 확인할 수 있습니다.\n학습 정확도는 계속 상승하지만 검증 정확도가 정체되거나 하락한다면 과적합 가능성을 의심할 수 있습니다.",
    "steps": [
     {
      "line": "plt.plot(history.history['accuracy'], label='train accuracy')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'accuracy'],",
       "label='train accuracy')"
      ],
      "bank": [
       "label='train accuracy')",
       "'accuracy'],",
       "history",
       ".plot(",
       ".history[",
       "plt"
      ]
     },
     {
      "line": "plt.plot(history.history['val_accuracy'], label='validation accuracy')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'val_accuracy'],",
       "label='validation accuracy')"
      ],
      "bank": [
       "'val_accuracy'],",
       "label='validation accuracy')",
       "plt",
       ".plot(",
       ".history[",
       "history"
      ]
     },
     {
      "line": "plt.title('Model Accuracy')",
      "parts": [
       "plt",
       ".title(",
       "'Model Accuracy')"
      ],
      "bank": [
       ".title(",
       "'Model Accuracy')",
       "plt"
      ]
     },
     {
      "line": "plt.xlabel('Epoch')",
      "parts": [
       "plt",
       ".xlabel(",
       "'Epoch')"
      ],
      "bank": [
       "plt",
       "'Epoch')",
       ".xlabel("
      ]
     },
     {
      "line": "plt.ylabel('Accuracy')",
      "parts": [
       "plt",
       ".ylabel(",
       "'Accuracy')"
      ],
      "bank": [
       ".ylabel(",
       "'Accuracy')",
       "plt"
      ]
     },
     {
      "line": "plt.legend()",
      "parts": [
       "plt",
       ".legend()"
      ],
      "bank": [
       ".count()",
       ".legend()",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "plt",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "14-2",
    "prompt": "최고 검증 Accuracy와 해당 epoch를 출력하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "val_acc_list = history.history['val_accuracy']\nbest_val_acc = max(val_acc_list)\nbest_epoch = val_acc_list.index(best_val_acc) + 1\n\nprint('최고 검증 Accuracy:', round(best_val_acc, 4))\nprint('최고 검증 Accuracy epoch:', best_epoch)",
    "note": "history.history에는 epoch별 학습 결과가 딕셔너리 형태로 저장됩니다.\nval_accuracy는 검증 데이터에 대한 정확도입니다.\n최고 검증 정확도가 나타난 epoch를 확인하면 모델이 어느 시점에서 가장 좋은 일반화 성능을 보였는지 알 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('최고 검증 Accuracy:', round(best_val_acc, 4))\nprint('최고 검증 Accuracy epoch:', best_epoch)",
    "steps": [
     {
      "line": "val_acc_list = history.history['val_accuracy']",
      "parts": [
       "val_acc_list",
       "=",
       "history",
       ".history[",
       "'val_accuracy']"
      ],
      "bank": [
       "history",
       "'val_accuracy']",
       "=",
       "val_acc_list",
       ".history["
      ]
     },
     {
      "line": "best_val_acc = max(val_acc_list)",
      "parts": [
       "best_val_acc",
       "=",
       "max(",
       "val_acc_list)"
      ],
      "bank": [
       "best_val_acc",
       "=",
       "val_acc_list)",
       "max("
      ]
     },
     {
      "line": "best_epoch = val_acc_list.index(best_val_acc) + 1",
      "parts": [
       "best_epoch",
       "=",
       "val_acc_list",
       ".index(",
       "best_val_acc)",
       "+",
       "1"
      ],
      "bank": [
       "best_epoch",
       "best_val_acc)",
       "1",
       "val_acc_list",
       ".index(",
       "+",
       "="
      ]
     },
     {
      "line": "print('최고 검증 Accuracy:', round(best_val_acc, 4))",
      "parts": [
       "print(",
       "'최고 검증 Accuracy:',",
       "round(",
       "best_val_acc,",
       "4))"
      ],
      "bank": [
       "'최고 검증 Accuracy:',",
       "print(",
       "best_val_acc,",
       "round(",
       "4))"
      ]
     },
     {
      "line": "print('최고 검증 Accuracy epoch:', best_epoch)",
      "parts": [
       "print(",
       "'최고 검증 Accuracy epoch:',",
       "best_epoch)"
      ],
      "bank": [
       "'최고 검증 Accuracy epoch:',",
       "best_epoch)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "14-3",
    "prompt": "마지막 epoch 기준 학습 Accuracy와 검증 Accuracy의 차이를 계산하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "last_train_acc = history.history['accuracy'][-1]\nlast_val_acc = history.history['val_accuracy'][-1]\n\ngap = last_train_acc - last_val_acc\n\nprint('마지막 학습 Accuracy:', round(last_train_acc, 4))\nprint('마지막 검증 Accuracy:', round(last_val_acc, 4))\nprint('Accuracy 차이:', round(gap, 4))",
    "note": "학습 Accuracy와 검증 Accuracy의 차이가 크면 모델이 학습 데이터에 과적합되었을 가능성이 있습니다.\n반대로 두 값이 비슷하고 검증 성능도 안정적이라면 일반화 성능이 상대적으로 안정적이라고 볼 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('마지막 학습 Accuracy:', round(last_train_acc, 4))\nprint('마지막 검증 Accuracy:', round(last_val_acc, 4))\nprint('Accuracy 차이:', round(gap, 4))",
    "steps": [
     {
      "line": "last_train_acc = history.history['accuracy'][-1]",
      "parts": [
       "last_train_acc",
       "=",
       "history",
       ".history[",
       "'accuracy'][",
       "-",
       "1]"
      ],
      "bank": [
       "last_train_acc",
       "-",
       "=",
       "1]",
       ".history[",
       "history",
       "'accuracy']["
      ]
     },
     {
      "line": "last_val_acc = history.history['val_accuracy'][-1]",
      "parts": [
       "last_val_acc",
       "=",
       "history",
       ".history[",
       "'val_accuracy'][",
       "-",
       "1]"
      ],
      "bank": [
       "'val_accuracy'][",
       "-",
       "last_val_acc",
       "1]",
       "history",
       ".history[",
       "="
      ]
     },
     {
      "line": "gap = last_train_acc - last_val_acc",
      "parts": [
       "gap",
       "=",
       "last_train_acc",
       "-",
       "last_val_acc"
      ],
      "bank": [
       "=",
       "last_val_acc",
       "last_train_acc",
       "-",
       "gap"
      ]
     },
     {
      "line": "print('마지막 학습 Accuracy:', round(last_train_acc, 4))",
      "parts": [
       "print(",
       "'마지막 학습 Accuracy:',",
       "round(",
       "last_train_acc,",
       "4))"
      ],
      "bank": [
       "4))",
       "print(",
       "'마지막 학습 Accuracy:',",
       "last_train_acc,",
       "round("
      ]
     },
     {
      "line": "print('마지막 검증 Accuracy:', round(last_val_acc, 4))",
      "parts": [
       "print(",
       "'마지막 검증 Accuracy:',",
       "round(",
       "last_val_acc,",
       "4))"
      ],
      "bank": [
       "round(",
       "'마지막 검증 Accuracy:',",
       "4))",
       "last_val_acc,",
       "print("
      ]
     },
     {
      "line": "print('Accuracy 차이:', round(gap, 4))",
      "parts": [
       "print(",
       "'Accuracy 차이:',",
       "round(",
       "gap,",
       "4))"
      ],
      "bank": [
       "round(",
       "print(",
       "gap,",
       "'Accuracy 차이:',",
       "4))"
      ]
     }
    ]
   }
  ]
 },
 {
  "n": 3,
  "title": "온라인 쇼핑몰 매출 예측",
  "taskType": "회귀",
  "filename": "shopping.csv",
  "questions": [
   {
    "id": "1",
    "prompt": "온라인 쇼핑몰 매출 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.\n\n조건은 다음과 같습니다.\n\n- pandas는 pd로 불러오세요.\n- numpy는 np로 불러오세요.\n- matplotlib.pyplot은 plt로 불러오세요.\n- seaborn은 sns로 불러오세요.",
    "context": "",
    "solution": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns",
    "note": "데이터 분석에는 pandas, 수치 연산에는 numpy, 시각화에는 matplotlib과 seaborn을 사용합니다.",
    "steps": [
     {
      "line": "import pandas as pd",
      "parts": [
       "import",
       "pandas",
       "as",
       "pd"
      ],
      "bank": [
       "import",
       "pandas",
       "pd",
       "as"
      ]
     },
     {
      "line": "import numpy as np",
      "parts": [
       "import",
       "numpy",
       "as",
       "np"
      ],
      "bank": [
       "as",
       "import",
       "np",
       "numpy"
      ]
     },
     {
      "line": "import matplotlib.pyplot as plt",
      "parts": [
       "import",
       "matplotlib.pyplot",
       "as",
       "plt"
      ],
      "bank": [
       "import",
       "matplotlib.pyplot",
       "plt",
       "as"
      ]
     },
     {
      "line": "import seaborn as sns",
      "parts": [
       "import",
       "seaborn",
       "as",
       "sns"
      ],
      "bank": [
       "as",
       "seaborn",
       "import",
       "sns"
      ]
     }
    ]
   },
   {
    "id": "2-1",
    "prompt": "shopping.csv 파일을 불러와 shop_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.\n\n조건은 다음과 같습니다.\n\n- pd.read_csv()를 사용하세요.\n- 데이터프레임 변수명은 shop_df로 지정하세요.\n- 데이터의 크기를 출력하세요.\n- 앞 4개 행을 출력하세요.",
    "context": "파일을 불러와 데이터의 기본 구조를 확인하세요.",
    "solution": "shop_df = pd.read_csv('shopping.csv')\nprint('데이터 크기:', shop_df.shape)\nshop_df.head(4)",
    "note": "pandas의 read_csv()를 이용해 파일에 저장된 데이터를 불러올 수 있습니다. 이 데이터는 700개의 쇼핑몰 방문 세션과 10개의 컬럼으로 구성되어 있습니다.",
    "steps": [
     {
      "line": "shop_df = pd.read_csv('shopping.csv')",
      "parts": [
       "shop_df",
       "=",
       "pd",
       ".read_csv(",
       "'shopping.csv')"
      ],
      "bank": [
       "'shopping.csv')",
       "shop_df",
       "=",
       ".read_csv(",
       "pd"
      ]
     },
     {
      "line": "print('데이터 크기:', shop_df.shape)",
      "parts": [
       "print(",
       "'데이터 크기:',",
       "shop_df",
       ".shape)"
      ],
      "bank": [
       "'데이터 크기:',",
       ".shape)",
       "print(",
       "shop_df"
      ]
     },
     {
      "line": "shop_df.head(4)",
      "parts": [
       "shop_df",
       ".head(",
       "4)"
      ],
      "bank": [
       ".head(",
       "4)",
       "shop_df"
      ]
     }
    ]
   },
   {
    "id": "2-2",
    "prompt": "컬럼별 결측치 개수와 타깃 변수 revenue_krw의 기초 통계량을 출력하세요.",
    "context": "파일을 불러와 데이터의 기본 구조를 확인하세요.",
    "solution": "print('\\n결측치 개수')\nprint(shop_df.isnull().sum())\nprint('\\n매출 기초 통계량')\nprint(shop_df['revenue_krw'].describe())",
    "note": "타깃 변수는 revenue_krw이며, 각 세션에서 발생한 매출 금액을 의미합니다.\n결측치는 session_time_min과 click_rate_pct 컬럼에 존재합니다.",
    "scaffold": "print('\\n결측치 개수')\n# 여기에 답안을 작성하세요.\n\nprint('\\n매출 기초 통계량')\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "print('\\n결측치 개수')",
      "parts": [
       "print(",
       "'\\n결측치 개수')"
      ],
      "bank": [
       "print(",
       ".count()",
       "'\\n결측치 개수')"
      ]
     },
     {
      "line": "print(shop_df.isnull().sum())",
      "parts": [
       "print(",
       "shop_df",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "shop_df",
       ".isnull()",
       "print(",
       ".sum())"
      ]
     },
     {
      "line": "print('\\n매출 기초 통계량')",
      "parts": [
       "print(",
       "'\\n매출 기초 통계량')"
      ],
      "bank": [
       ".count()",
       "'\\n매출 기초 통계량')",
       "print("
      ]
     },
     {
      "line": "print(shop_df['revenue_krw'].describe())",
      "parts": [
       "print(",
       "shop_df[",
       "'revenue_krw']",
       ".describe())"
      ],
      "bank": [
       ".describe())",
       "shop_df[",
       "'revenue_krw']",
       "print("
      ]
     }
    ]
   },
   {
    "id": "3-1",
    "prompt": "channel별 세션 수를 막대그래프로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.countplot()을 사용하세요.\n- x축은 channel로 설정하세요.\n- 그래프 제목은 '채널별 세션 수'로 설정하세요.",
    "context": "방문자가 어떤 채널을 통해 가장 많이 유입되었는지 확인하려 합니다.",
    "solution": "sns.countplot(data=shop_df, x='channel')\nplt.title('채널별 세션 수')\nplt.show()",
    "note": "countplot()은 범주형 변수의 빈도를 시각화할 때 사용합니다.\n유입 채널별 방문 세션 수를 비교할 수 있습니다.",
    "steps": [
     {
      "line": "sns.countplot(data=shop_df, x='channel')",
      "parts": [
       "sns",
       ".countplot(",
       "data=shop_df,",
       "x='channel')"
      ],
      "bank": [
       "data=shop_df,",
       "sns",
       ".countplot(",
       "x='channel')"
      ]
     },
     {
      "line": "plt.title('채널별 세션 수')",
      "parts": [
       "plt",
       ".title(",
       "'채널별 세션 수')"
      ],
      "bank": [
       ".title(",
       "'채널별 세션 수')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       ".show()",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "3-2",
    "prompt": "channel별 세션 수를 직접 계산하고, 가장 많이 유입된 채널을 출력하세요.\n- idxmax()를 이용해 가장 많이 유입된 채널을 구합니다.",
    "context": "방문자가 어떤 채널을 통해 가장 많이 유입되었는지 확인하려 합니다.",
    "solution": "channel_count = shop_df['channel'].value_counts()\nprint(channel_count)\n\ntop_channel = channel_count.idxmax()\nprint('가장 많이 유입된 채널:', top_channel)",
    "note": "그래프만 보고 답을 고르는 것보다 value_counts()로 실제 빈도를 계산하는 편이 더 명확합니다.\n이 데이터에서는 검색광고 채널의 세션 수가 가장 많습니다.",
    "scaffold": "# 여기에 답안을 입력하세요.\nprint(channel_count)\n\n# 여기에 답안을 입력하세요.\nprint('가장 많이 유입된 채널:', top_channel)",
    "steps": [
     {
      "line": "channel_count = shop_df['channel'].value_counts()",
      "parts": [
       "channel_count",
       "=",
       "shop_df[",
       "'channel']",
       ".value_counts()"
      ],
      "bank": [
       "'channel']",
       "=",
       "channel_count",
       ".value_counts()",
       "shop_df["
      ]
     },
     {
      "line": "print(channel_count)",
      "parts": [
       "print(",
       "channel_count)"
      ],
      "bank": [
       "channel_count)",
       "print(",
       "print("
      ]
     },
     {
      "line": "top_channel = channel_count.idxmax()",
      "parts": [
       "top_channel",
       "=",
       "channel_count",
       ".idxmax()"
      ],
      "bank": [
       ".idxmax()",
       "channel_count",
       "=",
       "top_channel"
      ]
     },
     {
      "line": "print('가장 많이 유입된 채널:', top_channel)",
      "parts": [
       "print(",
       "'가장 많이 유입된 채널:',",
       "top_channel)"
      ],
      "bank": [
       "'가장 많이 유입된 채널:',",
       "top_channel)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "4-1",
    "prompt": "channel별 revenue_krw 분포를 박스플롯으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.boxplot()을 사용하세요.\n- x축은 channel, y축은 revenue_krw로 설정하세요.\n- 그래프 제목은 '채널별 매출 분포'로 설정하세요.",
    "context": "유입 채널에 따라 세션 매출이 어떻게 다른지 확인하려 합니다.",
    "solution": "sns.boxplot(data=shop_df, x='channel', y='revenue_krw')\nplt.title('채널별 매출 분포')\nplt.show()",
    "note": "박스플롯은 그룹별 중앙값, 사분위수, 이상치 여부를 확인할 수 있는 시각화 방법입니다.",
    "steps": [
     {
      "line": "sns.boxplot(data=shop_df, x='channel', y='revenue_krw')",
      "parts": [
       "sns",
       ".boxplot(",
       "data=shop_df,",
       "x='channel',",
       "y='revenue_krw')"
      ],
      "bank": [
       "x='channel',",
       "data=shop_df,",
       ".boxplot(",
       "y='revenue_krw')",
       "sns"
      ]
     },
     {
      "line": "plt.title('채널별 매출 분포')",
      "parts": [
       "plt",
       ".title(",
       "'채널별 매출 분포')"
      ],
      "bank": [
       "'채널별 매출 분포')",
       ".title(",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       ".show()",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "4-2",
    "prompt": "channel별 매출 중앙값을 계산하고, 중앙값이 가장 높은 채널을 출력하세요.",
    "context": "유입 채널에 따라 세션 매출이 어떻게 다른지 확인하려 합니다.",
    "solution": "channel_median = shop_df.groupby('channel')['revenue_krw'].median()\nprint(channel_median.sort_values(ascending=False))\n\ntop_revenue_channel = channel_median.idxmax()\nprint('매출 중앙값이 가장 높은 채널:', top_revenue_channel)",
    "note": "박스플롯만으로 대략적인 비교는 가능하지만, 정확한 중앙값은 계산을 통해 확인하는 것이 좋습니다.\n이 데이터에서는 유튜브 채널의 매출 중앙값이 가장 높습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(channel_median.sort_values(ascending=False))\n\n# 여기에 답안을 작성하세요.\nprint('매출 중앙값이 가장 높은 채널:', top_revenue_channel)",
    "steps": [
     {
      "line": "channel_median = shop_df.groupby('channel')['revenue_krw'].median()",
      "parts": [
       "channel_median",
       "=",
       "shop_df",
       ".groupby(",
       "'channel')[",
       "'revenue_krw']",
       ".median()"
      ],
      "bank": [
       "channel_median",
       "shop_df",
       ".median()",
       ".groupby(",
       "=",
       "'channel')[",
       "'revenue_krw']"
      ]
     },
     {
      "line": "print(channel_median.sort_values(ascending=False))",
      "parts": [
       "print(",
       "channel_median",
       ".sort_values(",
       "ascending=False))"
      ],
      "bank": [
       "channel_median",
       "ascending=False))",
       ".sort_values(",
       "print("
      ]
     },
     {
      "line": "top_revenue_channel = channel_median.idxmax()",
      "parts": [
       "top_revenue_channel",
       "=",
       "channel_median",
       ".idxmax()"
      ],
      "bank": [
       ".idxmax()",
       "channel_median",
       "=",
       "top_revenue_channel"
      ]
     },
     {
      "line": "print('매출 중앙값이 가장 높은 채널:', top_revenue_channel)",
      "parts": [
       "print(",
       "'매출 중앙값이 가장 높은 채널:',",
       "top_revenue_channel)"
      ],
      "bank": [
       "'매출 중앙값이 가장 높은 채널:',",
       "top_revenue_channel)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "5",
    "prompt": "회원 등급에 따라 평균 매출이 어떻게 다른지 확인하려 합니다.\n\n조건은 다음과 같습니다.\n\n- membership으로 그룹화하세요.\n- revenue_krw의 평균을 계산하세요.\n- 평균 매출 기준으로 내림차순 정렬하세요.",
    "context": "",
    "solution": "membership_mean = shop_df.groupby('membership')['revenue_krw'].mean()\nmembership_mean_sort = membership_mean.sort_values(ascending=False)\nprint(membership_mean_sort)",
    "note": "회원 등급별 평균 매출을 비교하면 어떤 고객군이 높은 매출을 발생시키는지 확인할 수 있습니다.\n이 데이터에서는 VIP 회원의 평균 매출이 가장 높고, 일반 회원의 평균 매출이 가장 낮습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(membership_mean_sort)",
    "steps": [
     {
      "line": "membership_mean = shop_df.groupby('membership')['revenue_krw'].mean()",
      "parts": [
       "membership_mean",
       "=",
       "shop_df",
       ".groupby(",
       "'membership')[",
       "'revenue_krw']",
       ".mean()"
      ],
      "bank": [
       "'membership')[",
       ".groupby(",
       "shop_df",
       "membership_mean",
       ".mean()",
       "'revenue_krw']",
       "="
      ]
     },
     {
      "line": "membership_mean_sort = membership_mean.sort_values(ascending=False)",
      "parts": [
       "membership_mean_sort",
       "=",
       "membership_mean",
       ".sort_values(",
       "ascending=False)"
      ],
      "bank": [
       ".sort_values(",
       "ascending=False)",
       "=",
       "membership_mean_sort",
       "membership_mean"
      ]
     },
     {
      "line": "print(membership_mean_sort)",
      "parts": [
       "print(",
       "membership_mean_sort)"
      ],
      "bank": [
       "print(",
       "membership_mean_sort)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "6",
    "prompt": "session_time_min과 click_rate_pct 컬럼에 결측치가 존재합니다. 모델 학습을 위해 결측치를 처리하세요.\n\n조건은 다음과 같습니다.\n\n- 결측치 처리 전 전체 결측치 개수를 출력하세요.\n- session_time_min의 결측치는 중앙값으로 대체하세요.\n- click_rate_pct의 결측치는 평균값으로 대체하세요.\n- 결측치 처리 후 전체 결측치 개수를 출력하세요.\n- 대체에 사용한 중앙값과 평균값을 출력하세요.",
    "context": "",
    "solution": "print('처리 전 결측치 개수')\nprint(shop_df.isnull().sum())\n\nsession_median = shop_df['session_time_min'].median()\nclick_mean = shop_df['click_rate_pct'].mean()\n\nprint('session_time_min 중앙값:', session_median)\nprint('click_rate_pct 평균값:', round(click_mean, 4))\n\nshop_df['session_time_min'] = shop_df['session_time_min'].fillna(session_median)\nshop_df['click_rate_pct'] = shop_df['click_rate_pct'].fillna(click_mean)\n\nprint('처리 후 전체 결측치 수:', shop_df.isnull().sum().sum())",
    "note": "session_time_min은 일부 긴 체류 시간이 존재할 수 있으므로 중앙값으로 대체하는 방식이 적절합니다.\nclick_rate_pct는 평균값으로 결측치를 대체하도록 문제 조건을 설정했습니다.\n결측치 처리 후에는 전체 결측치 수가 0인지 확인해야 합니다.",
    "scaffold": "print('처리 전 결측치 개수')\n# 여기에 답안을 입력하세요.\n\nprint('session_time_min 중앙값:', session_median)\nprint('click_rate_pct 평균값:', round(click_mean, 4))\n\n# 여기에 답안을 입력하세요.\nprint('처리 후 전체 결측치 수:', shop_df.isnull().sum().sum())",
    "steps": [
     {
      "line": "print('처리 전 결측치 개수')",
      "parts": [
       "print(",
       "'처리 전 결측치 개수')"
      ],
      "bank": [
       ".mean()",
       "'처리 전 결측치 개수')",
       "print("
      ]
     },
     {
      "line": "print(shop_df.isnull().sum())",
      "parts": [
       "print(",
       "shop_df",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "print(",
       ".isnull()",
       ".sum())",
       "shop_df"
      ]
     },
     {
      "line": "session_median = shop_df['session_time_min'].median()",
      "parts": [
       "session_median",
       "=",
       "shop_df[",
       "'session_time_min']",
       ".median()"
      ],
      "bank": [
       "session_median",
       "shop_df[",
       "=",
       ".median()",
       "'session_time_min']"
      ]
     },
     {
      "line": "click_mean = shop_df['click_rate_pct'].mean()",
      "parts": [
       "click_mean",
       "=",
       "shop_df[",
       "'click_rate_pct']",
       ".mean()"
      ],
      "bank": [
       "shop_df[",
       "=",
       "'click_rate_pct']",
       "click_mean",
       ".mean()"
      ]
     },
     {
      "line": "print('session_time_min 중앙값:', session_median)",
      "parts": [
       "print(",
       "'session_time_min 중앙값:',",
       "session_median)"
      ],
      "bank": [
       "session_median)",
       "print(",
       "'session_time_min 중앙값:',"
      ]
     },
     {
      "line": "print('click_rate_pct 평균값:', round(click_mean, 4))",
      "parts": [
       "print(",
       "'click_rate_pct 평균값:',",
       "round(",
       "click_mean,",
       "4))"
      ],
      "bank": [
       "click_mean,",
       "print(",
       "'click_rate_pct 평균값:',",
       "4))",
       "round("
      ]
     },
     {
      "line": "shop_df['session_time_min'] = shop_df['session_time_min'].fillna(session_median)",
      "parts": [
       "shop_df[",
       "'session_time_min']",
       "=",
       "shop_df[",
       "'session_time_min']",
       ".fillna(",
       "session_median)"
      ],
      "bank": [
       "=",
       "'session_time_min']",
       "'session_time_min']",
       ".fillna(",
       "shop_df[",
       "session_median)",
       "shop_df["
      ]
     },
     {
      "line": "shop_df['click_rate_pct'] = shop_df['click_rate_pct'].fillna(click_mean)",
      "parts": [
       "shop_df[",
       "'click_rate_pct']",
       "=",
       "shop_df[",
       "'click_rate_pct']",
       ".fillna(",
       "click_mean)"
      ],
      "bank": [
       "click_mean)",
       "'click_rate_pct']",
       "=",
       "'click_rate_pct']",
       ".fillna(",
       "shop_df[",
       "shop_df["
      ]
     },
     {
      "line": "print('처리 후 전체 결측치 수:', shop_df.isnull().sum().sum())",
      "parts": [
       "print(",
       "'처리 후 전체 결측치 수:',",
       "shop_df",
       ".isnull()",
       ".sum()",
       ".sum())"
      ],
      "bank": [
       ".sum())",
       ".sum()",
       "print(",
       "'처리 후 전체 결측치 수:',",
       "shop_df",
       ".isnull()"
      ]
     }
    ]
   },
   {
    "id": "7",
    "prompt": "머신러닝 모델이 범주형 변수를 학습할 수 있도록 원-핫 인코딩을 수행하세요.\n\n조건은 다음과 같습니다.\n\n- 인코딩 대상 컬럼은 channel, device, age_group, membership입니다.\n- pd.get_dummies()를 사용하세요.\n- drop_first=True를 설정하세요.\n- 결과는 shop_encoded 변수에 저장하세요.\n- 인코딩 후 데이터의 크기를 출력하세요.",
    "context": "",
    "solution": "shop_encoded = pd.get_dummies(\n    shop_df,\n    columns=['channel', 'device', 'age_group', 'membership'],\n    drop_first=True )\nprint('인코딩 후 데이터 크기:', shop_encoded.shape)\nshop_encoded.head()",
    "note": "문자열 형태의 범주형 변수는 대부분의 머신러닝 모델에 그대로 입력하기 어렵습니다.\npd.get_dummies()를 사용하면 범주형 변수를 0과 1로 이루어진 더미 변수로 변환할 수 있습니다.\ndrop_first=True는 다중공선성 문제를 줄이기 위해 첫 번째 범주를 제거하는 옵션입니다.",
    "steps": [
     {
      "line": "shop_encoded = pd.get_dummies(",
      "parts": [
       "shop_encoded",
       "=",
       "pd",
       ".get_dummies("
      ],
      "bank": [
       "pd",
       "=",
       ".get_dummies(",
       "shop_encoded"
      ]
     },
     {
      "line": "    shop_df,",
      "parts": [
       "shop_df",
       ","
      ],
      "bank": [
       "shop_df",
       ",",
       ".sum()"
      ]
     },
     {
      "line": "    columns=['channel', 'device', 'age_group', 'membership'],",
      "parts": [
       "columns",
       "=[",
       "'channel',",
       "'device',",
       "'age_group',",
       "'membership'],"
      ],
      "bank": [
       "'membership'],",
       "'age_group',",
       "=[",
       "columns",
       "'device',",
       "'channel',"
      ]
     },
     {
      "line": "    drop_first=True )",
      "parts": [
       "drop_first",
       "=",
       "True)"
      ],
      "bank": [
       "=",
       "drop_first",
       "True)"
      ]
     },
     {
      "line": "print('인코딩 후 데이터 크기:', shop_encoded.shape)",
      "parts": [
       "print(",
       "'인코딩 후 데이터 크기:',",
       "shop_encoded",
       ".shape)"
      ],
      "bank": [
       "shop_encoded",
       "'인코딩 후 데이터 크기:',",
       "print(",
       ".shape)"
      ]
     },
     {
      "line": "shop_encoded.head()",
      "parts": [
       "shop_encoded",
       ".head()"
      ],
      "bank": [
       ".mean()",
       ".head()",
       "shop_encoded"
      ]
     }
    ]
   },
   {
    "id": "8",
    "prompt": "revenue_krw를 예측하기 위해 피처와 타깃을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.\n\n조건은 다음과 같습니다.\n\n- revenue_krw 컬럼은 타깃 변수 y로 저장하세요.\n- 나머지 컬럼은 피처 변수 X로 저장하세요.\n- train_test_split()을 사용하세요.\n- 검증 데이터 비율은 20%로 설정하세요.\n- random_state=42를 설정하세요.\n- 훈련 데이터와 검증 데이터의 크기를 출력하세요.",
    "context": "",
    "solution": "from sklearn.model_selection import train_test_split\n\nX = shop_encoded.drop('revenue_krw', axis=1)\ny = shop_encoded['revenue_krw']\n\nX_train, X_valid, y_train, y_valid = train_test_split(\n    X,\n    y,\n    test_size=0.2,\n    random_state=42 )\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "note": "revenue_krw는 예측해야 할 타깃 변수입니다.\n나머지 컬럼은 모델 학습에 사용할 피처입니다.\n회귀 문제에서는 분류 문제처럼 stratify를 필수로 사용하지 않습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "steps": [
     {
      "line": "from sklearn.model_selection import train_test_split",
      "parts": [
       "from",
       "sklearn.model_selection",
       "import",
       "train_test_split"
      ],
      "bank": [
       "import",
       "sklearn.model_selection",
       "train_test_split",
       "from"
      ]
     },
     {
      "line": "X = shop_encoded.drop('revenue_krw', axis=1)",
      "parts": [
       "X",
       "=",
       "shop_encoded",
       ".drop(",
       "'revenue_krw',",
       "axis=1)"
      ],
      "bank": [
       ".drop(",
       "=",
       "'revenue_krw',",
       "axis=1)",
       "shop_encoded",
       "X"
      ]
     },
     {
      "line": "y = shop_encoded['revenue_krw']",
      "parts": [
       "y",
       "=",
       "shop_encoded[",
       "'revenue_krw']"
      ],
      "bank": [
       "'revenue_krw']",
       "shop_encoded[",
       "y",
       "="
      ]
     },
     {
      "line": "X_train, X_valid, y_train, y_valid = train_test_split(",
      "parts": [
       "X_train,",
       "X_valid,",
       "y_train,",
       "y_valid=train_test_split("
      ],
      "bank": [
       "y_train,",
       "y_valid=train_test_split(",
       "X_valid,",
       "X_train,"
      ]
     },
     {
      "line": "    X,",
      "parts": [
       "X",
       ","
      ],
      "bank": [
       "X",
       ".mean()",
       ","
      ]
     },
     {
      "line": "    y,",
      "parts": [
       "y",
       ","
      ],
      "bank": [
       "y",
       ",",
       ".sum()"
      ]
     },
     {
      "line": "    test_size=0.2,",
      "parts": [
       "test_size",
       "=",
       "0.2,"
      ],
      "bank": [
       "=",
       "test_size",
       "0.2,"
      ]
     },
     {
      "line": "    random_state=42 )",
      "parts": [
       "random_state",
       "=",
       "42)"
      ],
      "bank": [
       "random_state",
       "42)",
       "="
      ]
     },
     {
      "line": "print('학습 세트:', X_train.shape)",
      "parts": [
       "print(",
       "'학습 세트:',",
       "X_train",
       ".shape)"
      ],
      "bank": [
       "'학습 세트:',",
       "print(",
       ".shape)",
       "X_train"
      ]
     },
     {
      "line": "print('검증 세트:', X_valid.shape)",
      "parts": [
       "print(",
       "'검증 세트:',",
       "X_valid",
       ".shape)"
      ],
      "bank": [
       ".shape)",
       "X_valid",
       "'검증 세트:',",
       "print("
      ]
     }
    ]
   },
   {
    "id": "9-1",
    "prompt": "StandardScaler를 올바르게 적용하세요.\n\n조건은 다음과 같습니다.\n\n- StandardScaler를 import하세요.\n- ss 변수에 StandardScaler() 객체를 생성하세요.\n- 훈련 데이터에는 fit_transform()을 적용하세요.\n- 검증 데이터에는 transform()만 적용하세요.\n- 스케일링 후 훈련 데이터의 전체 평균과 표준편차를 출력하세요.",
    "context": "모델 학습을 위해 피처 데이터의 스케일을 표준화하려 합니다.",
    "solution": "from sklearn.preprocessing import StandardScaler\n\nss = StandardScaler()\n\nX_train_scaled = ss.fit_transform(X_train)\nX_valid_scaled = ss.transform(X_valid)\n\nX_train_scaled_mean = round(X_train_scaled.mean(), 4)\nX_train_scaled_std = round(X_train_scaled.std(), 4)\n\nprint('훈련 데이터 평균:', X_train_scaled_mean)\nprint('훈련 데이터 표준편차:', X_train_scaled_std)",
    "note": "훈련 데이터에는 스케일링 기준을 학습해야 하므로 fit_transform()을 사용합니다.\n검증 데이터에는 훈련 데이터에서 학습된 기준을 그대로 적용해야 하므로 transform()만 사용합니다.\n검증 데이터에 fit_transform()을 사용하면 검증 데이터의 통계 정보가 반영되어 데이터 누수가 발생할 수 있습니다",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('훈련 데이터 평균:', X_train_scaled_mean)\nprint('훈련 데이터 표준편차:', X_train_scaled_std)",
    "steps": [
     {
      "line": "from sklearn.preprocessing import StandardScaler",
      "parts": [
       "from",
       "sklearn.preprocessing",
       "import",
       "StandardScaler"
      ],
      "bank": [
       "StandardScaler",
       "import",
       "from",
       "sklearn.preprocessing"
      ]
     },
     {
      "line": "ss = StandardScaler()",
      "parts": [
       "ss",
       "=",
       "StandardScaler()"
      ],
      "bank": [
       "=",
       "StandardScaler()",
       "ss"
      ]
     },
     {
      "line": "X_train_scaled = ss.fit_transform(X_train)",
      "parts": [
       "X_train_scaled",
       "=",
       "ss",
       ".fit_transform(",
       "X_train)"
      ],
      "bank": [
       "X_train)",
       "=",
       ".fit_transform(",
       "ss",
       "X_train_scaled"
      ]
     },
     {
      "line": "X_valid_scaled = ss.transform(X_valid)",
      "parts": [
       "X_valid_scaled",
       "=",
       "ss",
       ".transform(",
       "X_valid)"
      ],
      "bank": [
       "ss",
       ".transform(",
       "=",
       "X_valid_scaled",
       "X_valid)"
      ]
     },
     {
      "line": "X_train_scaled_mean = round(X_train_scaled.mean(), 4)",
      "parts": [
       "X_train_scaled_mean",
       "=",
       "round(",
       "X_train_scaled",
       ".mean(),",
       "4)"
      ],
      "bank": [
       ".mean(),",
       "round(",
       "X_train_scaled_mean",
       "4)",
       "X_train_scaled",
       "="
      ]
     },
     {
      "line": "X_train_scaled_std = round(X_train_scaled.std(), 4)",
      "parts": [
       "X_train_scaled_std",
       "=",
       "round(",
       "X_train_scaled",
       ".std(),",
       "4)"
      ],
      "bank": [
       "=",
       "X_train_scaled_std",
       "4)",
       "round(",
       "X_train_scaled",
       ".std(),"
      ]
     },
     {
      "line": "print('훈련 데이터 평균:', X_train_scaled_mean)",
      "parts": [
       "print(",
       "'훈련 데이터 평균:',",
       "X_train_scaled_mean)"
      ],
      "bank": [
       "'훈련 데이터 평균:',",
       "X_train_scaled_mean)",
       "print("
      ]
     },
     {
      "line": "print('훈련 데이터 표준편차:', X_train_scaled_std)",
      "parts": [
       "print(",
       "'훈련 데이터 표준편차:',",
       "X_train_scaled_std)"
      ],
      "bank": [
       "'훈련 데이터 표준편차:',",
       "X_train_scaled_std)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "9-2",
    "prompt": "스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.",
    "context": "모델 학습을 위해 피처 데이터의 스케일을 표준화하려 합니다.",
    "solution": "print(round(np.max(X_valid_scaled)))",
    "note": "StandardScaler는 데이터를 0과 1 사이로 바꾸는 방법이 아닙니다.\n평균을 0, 표준편차를 1로 맞추는 방식이므로 변환 후에도 1보다 큰 값이 나올 수 있습니다.",
    "steps": [
     {
      "line": "print(round(np.max(X_valid_scaled)))",
      "parts": [
       "print(",
       "round(",
       "np",
       ".max(",
       "X_valid_scaled)))"
      ],
      "bank": [
       "X_valid_scaled)))",
       "round(",
       "print(",
       "np",
       ".max("
      ]
     }
    ]
   },
   {
    "id": "10-1",
    "prompt": "LinearRegression 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- LinearRegression을 사용하세요.\n- 모델은 model_lr 변수에 저장하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "온라인 쇼핑몰 세션 매출을 예측하기 위해 두 개의 회귀 모델을 학습하세요.",
    "solution": "from sklearn.linear_model import LinearRegression\n\nmodel_lr = LinearRegression()\nmodel_lr.fit(X_train_scaled, y_train)\nprint('LinearRegression 학습 완료')",
    "note": "LinearRegression은 피처와 타깃 사이의 선형 관계를 기반으로 연속형 값을 예측하는 회귀 모델입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('LinearRegression 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.linear_model import LinearRegression",
      "parts": [
       "from",
       "sklearn.linear_model",
       "import",
       "LinearRegression"
      ],
      "bank": [
       "from",
       "import",
       "sklearn.linear_model",
       "LinearRegression"
      ]
     },
     {
      "line": "model_lr = LinearRegression()",
      "parts": [
       "model_lr",
       "=",
       "LinearRegression()"
      ],
      "bank": [
       "LinearRegression()",
       "=",
       "model_lr"
      ]
     },
     {
      "line": "model_lr.fit(X_train_scaled, y_train)",
      "parts": [
       "model_lr",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       "X_train_scaled,",
       "y_train)",
       "model_lr",
       ".fit("
      ]
     },
     {
      "line": "print('LinearRegression 학습 완료')",
      "parts": [
       "print(",
       "'LinearRegression 학습 완료')"
      ],
      "bank": [
       "print(",
       "'LinearRegression 학습 완료')",
       "print("
      ]
     }
    ]
   },
   {
    "id": "10-2",
    "prompt": "RandomForestRegressor 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- RandomForestRegressor를 사용하세요.\n- 모델은 model_rf 변수에 저장하세요.\n- n_estimators=100을 설정하세요.\n- max_depth=5를 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "온라인 쇼핑몰 세션 매출을 예측하기 위해 두 개의 회귀 모델을 학습하세요.",
    "solution": "from sklearn.ensemble import RandomForestRegressor\n\nmodel_rf = RandomForestRegressor(\n    n_estimators=100,\n    max_depth=5,\n    random_state=42 )\n\nmodel_rf.fit(X_train_scaled, y_train)\nprint('RandomForestRegressor 학습 완료')",
    "note": "RandomForestRegressor는 여러 개의 결정 트리를 조합하여 연속형 값을 예측하는 앙상블 회귀 모델입니다.\nmax_depth는 각 트리의 최대 깊이를 제한하는 하이퍼파라미터입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('RandomForestRegressor 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.ensemble import RandomForestRegressor",
      "parts": [
       "from",
       "sklearn.ensemble",
       "import",
       "RandomForestRegressor"
      ],
      "bank": [
       "from",
       "import",
       "sklearn.ensemble",
       "RandomForestRegressor"
      ]
     },
     {
      "line": "model_rf = RandomForestRegressor(",
      "parts": [
       "model_rf",
       "=",
       "RandomForestRegressor("
      ],
      "bank": [
       "model_rf",
       "RandomForestRegressor(",
       "="
      ]
     },
     {
      "line": "    n_estimators=100,",
      "parts": [
       "n_estimators",
       "=",
       "100,"
      ],
      "bank": [
       "100,",
       "=",
       "n_estimators"
      ]
     },
     {
      "line": "    max_depth=5,",
      "parts": [
       "max_depth",
       "=",
       "5,"
      ],
      "bank": [
       "5,",
       "=",
       "max_depth"
      ]
     },
     {
      "line": "    random_state=42 )",
      "parts": [
       "random_state",
       "=",
       "42)"
      ],
      "bank": [
       "random_state",
       "42)",
       "="
      ]
     },
     {
      "line": "model_rf.fit(X_train_scaled, y_train)",
      "parts": [
       "model_rf",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       ".fit(",
       "y_train)",
       "X_train_scaled,",
       "model_rf"
      ]
     },
     {
      "line": "print('RandomForestRegressor 학습 완료')",
      "parts": [
       "print(",
       "'RandomForestRegressor 학습 완료')"
      ],
      "bank": [
       "'RandomForestRegressor 학습 완료')",
       "print(",
       ".count()"
      ]
     }
    ]
   },
   {
    "id": "11",
    "prompt": "앞서 학습한 LinearRegression과 RandomForestRegressor의 성능을 비교하세요.\n\n조건은 다음과 같습니다.\n\n- 검증 데이터 X_valid_scaled, y_valid를 사용하세요.\n- mean_absolute_error와 r2_score를 사용하세요.\n- 두 모델의 MAE와 R² Score를 출력하세요.",
    "context": "",
    "solution": "from sklearn.metrics import mean_absolute_error, r2_score\n\ny_pred_lr = model_lr.predict(X_valid_scaled)\ny_pred_rf = model_rf.predict(X_valid_scaled)\n\nlr_mae = mean_absolute_error(y_valid, y_pred_lr)\nlr_r2 = r2_score(y_valid, y_pred_lr)\n\nrf_mae = mean_absolute_error(y_valid, y_pred_rf)\nrf_r2 = r2_score(y_valid, y_pred_rf)\n\nprint(f'LinearRegression MAE: {lr_mae:.2f}')\nprint(f'LinearRegression R² : {lr_r2:.4f}')\nprint(f'RandomForest MAE: {rf_mae:.2f}')\nprint(f'RandomForest R² : {rf_r2:.4f}')",
    "note": "MAE는 실제 매출과 예측 매출의 평균 절대 오차입니다. 값이 작을수록 좋습니다.\nR² Score는 모델이 타깃의 변동성을 얼마나 잘 설명하는지 나타내며, 일반적으로 1에 가까울수록 좋습니다.\n\n이 데이터에서는 LinearRegression의 MAE가 더 낮고 R² Score도 더 높습니다.\n따라서 검증 성능 기준으로는 LinearRegression이 RandomForestRegressor보다 더 우수합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint(f'LinearRegression MAE: {lr_mae:.2f}')\nprint(f'LinearRegression R² : {lr_r2:.4f}')\nprint(f'RandomForest MAE: {rf_mae:.2f}')\nprint(f'RandomForest R² : {rf_r2:.4f}')",
    "steps": [
     {
      "line": "from sklearn.metrics import mean_absolute_error, r2_score",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "mean_absolute_error,",
       "r2_score"
      ],
      "bank": [
       "import",
       "sklearn.metrics",
       "r2_score",
       "mean_absolute_error,",
       "from"
      ]
     },
     {
      "line": "y_pred_lr = model_lr.predict(X_valid_scaled)",
      "parts": [
       "y_pred_lr",
       "=",
       "model_lr",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       "y_pred_lr",
       "model_lr",
       "=",
       "X_valid_scaled)",
       ".predict("
      ]
     },
     {
      "line": "y_pred_rf = model_rf.predict(X_valid_scaled)",
      "parts": [
       "y_pred_rf",
       "=",
       "model_rf",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       "y_pred_rf",
       "model_rf",
       ".predict(",
       "X_valid_scaled)",
       "="
      ]
     },
     {
      "line": "lr_mae = mean_absolute_error(y_valid, y_pred_lr)",
      "parts": [
       "lr_mae",
       "=",
       "mean_absolute_error(",
       "y_valid,",
       "y_pred_lr)"
      ],
      "bank": [
       "=",
       "y_pred_lr)",
       "lr_mae",
       "y_valid,",
       "mean_absolute_error("
      ]
     },
     {
      "line": "lr_r2 = r2_score(y_valid, y_pred_lr)",
      "parts": [
       "lr_r2",
       "=",
       "r2_score(",
       "y_valid,",
       "y_pred_lr)"
      ],
      "bank": [
       "y_valid,",
       "lr_r2",
       "=",
       "y_pred_lr)",
       "r2_score("
      ]
     },
     {
      "line": "rf_mae = mean_absolute_error(y_valid, y_pred_rf)",
      "parts": [
       "rf_mae",
       "=",
       "mean_absolute_error(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "y_valid,",
       "rf_mae",
       "y_pred_rf)",
       "=",
       "mean_absolute_error("
      ]
     },
     {
      "line": "rf_r2 = r2_score(y_valid, y_pred_rf)",
      "parts": [
       "rf_r2",
       "=",
       "r2_score(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "=",
       "rf_r2",
       "y_pred_rf)",
       "y_valid,",
       "r2_score("
      ]
     },
     {
      "line": "print(f'LinearRegression MAE: {lr_mae:.2f}')",
      "parts": [
       "print(",
       "f'LinearRegression MAE: {lr_mae:.2f}')"
      ],
      "bank": [
       "f'LinearRegression MAE: {lr_mae:.2f}')",
       ".count()",
       "print("
      ]
     },
     {
      "line": "print(f'LinearRegression R² : {lr_r2:.4f}')",
      "parts": [
       "print(",
       "f'LinearRegression R² : {lr_r2:.4f}')"
      ],
      "bank": [
       "f'LinearRegression R² : {lr_r2:.4f}')",
       "print(",
       ".count()"
      ]
     },
     {
      "line": "print(f'RandomForest MAE: {rf_mae:.2f}')",
      "parts": [
       "print(",
       "f'RandomForest MAE: {rf_mae:.2f}')"
      ],
      "bank": [
       "f'RandomForest MAE: {rf_mae:.2f}')",
       ".mean()",
       "print("
      ]
     },
     {
      "line": "print(f'RandomForest R² : {rf_r2:.4f}')",
      "parts": [
       "print(",
       "f'RandomForest R² : {rf_r2:.4f}')"
      ],
      "bank": [
       "f'RandomForest R² : {rf_r2:.4f}')",
       "print(",
       ".mean()"
      ]
     }
    ]
   },
   {
    "id": "12-1",
    "prompt": "특성 중요도 상위 5개를 DataFrame으로 정리하세요.\n\n조건은 다음과 같습니다.\n\n- 변수명은 X의 컬럼명을 사용하세요.\n- 중요도는 model_rf.feature_importances_를 사용하세요.\n- 중요도 기준으로 내림차순 정렬하세요.\n- 상위 5개 변수를 출력하세요.",
    "context": "RandomForest 모델이 매출 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "fi = pd.DataFrame({\n    'feature': X.columns,\n    'importance': model_rf.feature_importances_ })\n\nfi_top5 = fi.sort_values('importance', ascending=False).head(5)\nfi_top5",
    "note": "RandomForest의 feature_importances_는 모델 예측에 각 변수가 얼마나 기여했는지를 나타냅니다.\n이 모델에서는 회원 등급 관련 변수와 세션 시간이 매출 예측에 상대적으로 중요한 변수로 나타납니다.\n단, 특성 중요도는 모델 내부 기준의 중요도이며 인과관계를 의미하지는 않습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nfi_top5",
    "steps": [
     {
      "line": "fi = pd.DataFrame({",
      "parts": [
       "fi",
       "=",
       "pd",
       ".DataFrame(",
       "{"
      ],
      "bank": [
       "pd",
       "fi",
       "=",
       ".DataFrame(",
       "{"
      ]
     },
     {
      "line": "    'feature': X.columns,",
      "parts": [
       "'feature':",
       "X",
       ".columns,"
      ],
      "bank": [
       "X",
       ".columns,",
       "'feature':"
      ]
     },
     {
      "line": "    'importance': model_rf.feature_importances_ })",
      "parts": [
       "'importance':",
       "model_rf",
       ".feature_importances_})"
      ],
      "bank": [
       ".feature_importances_})",
       "'importance':",
       "model_rf"
      ]
     },
     {
      "line": "fi_top5 = fi.sort_values('importance', ascending=False).head(5)",
      "parts": [
       "fi_top5",
       "=",
       "fi",
       ".sort_values(",
       "'importance',",
       "ascending=False)",
       ".head(",
       "5)"
      ],
      "bank": [
       "=",
       "fi_top5",
       "fi",
       "5)",
       ".sort_values(",
       ".head(",
       "'importance',",
       "ascending=False)"
      ]
     },
     {
      "line": "fi_top5",
      "parts": [
       "fi_top5"
      ],
      "bank": [
       "fi_top5",
       "X"
      ]
     }
    ]
   },
   {
    "id": "12-2",
    "prompt": "특성 중요도 상위 5개를 수평 막대그래프로 시각화하세요.\n- x는 impotance, y는 feature로 지정합니다.\n- palette는 'viridis'로 적용하세요.",
    "context": "RandomForest 모델이 매출 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "sns.barplot(data=fi_top5, x='importance', y='feature', palette='viridis')\nplt.title('특성 중요도 Top 5')\nplt.show()",
    "note": "",
    "scaffold": "# 여기에 답안을 작성하세요.\nplt.title('특성 중요도 Top 5')\nplt.show()",
    "steps": [
     {
      "line": "sns.barplot(data=fi_top5, x='importance', y='feature', palette='viridis')",
      "parts": [
       "sns",
       ".barplot(",
       "data=fi_top5,",
       "x='importance',",
       "y='feature',",
       "palette='viridis')"
      ],
      "bank": [
       "x='importance',",
       ".barplot(",
       "sns",
       "y='feature',",
       "data=fi_top5,",
       "palette='viridis')"
      ]
     },
     {
      "line": "plt.title('특성 중요도 Top 5')",
      "parts": [
       "plt",
       ".title(",
       "'특성 중요도 Top 5')"
      ],
      "bank": [
       "'특성 중요도 Top 5')",
       ".title(",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "plt",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "13",
    "prompt": "TensorFlow Keras를 사용하여 세션 매출을 예측하는 딥러닝 회귀 모델을 구성하세요.\n\n조건은 다음과 같습니다.\n\n- Sequential 모델을 사용하세요.\n- 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.\n- Dropout(0.2)를 추가하세요.\n- 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.\n- 출력층은 Dense(1, activation='linear')로 구성하세요.\n- 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.\n- EarlyStopping을 사용하세요.\n- monitor='val_loss', patience=10, restore_best_weights=True로 설정하세요.\n- 손실 함수는 mse, 평가지표는 mae를 사용하세요.\n- 학습 결과는 history 변수에 저장하세요.\n    - epoch = 100\n    - batch_size = 32\n    - validation_data=(X_valid_scaled, y_valid)\n    - callback=[estop]\n    - verbose=0",
    "context": "",
    "solution": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\nfrom tensorflow.keras.callbacks import EarlyStopping\n\ntf.random.set_seed(42)\n\nmodel = Sequential([\n    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),\n    Dropout(0.2),\n    Dense(32, activation='relu'),\n    Dense(1, activation='linear') ])\n\nestop = EarlyStopping(\n    monitor='val_loss',\n    patience=10,\n    restore_best_weights=True )\n\nmodel.compile(\n    optimizer='adam',\n    loss='mse',\n    metrics=['mae'] )\n\nhistory = model.fit(\n    X_train_scaled,\n    y_train,\n    epochs=100,\n    batch_size=32,\n    validation_data=(X_valid_scaled, y_valid),\n    callbacks=[estop],\n    verbose=0 )\n\nprint('딥러닝 모델 학습 완료')",
    "note": "revenue_krw는 연속형 숫자이므로 이 문제는 회귀 문제입니다.\n회귀 모델의 출력층은 일반적으로 Dense(1, activation='linear')를 사용합니다.\n손실 함수 mse는 큰 오차에 민감하게 반응하고, 평가지표 mae는 실제 매출과 예측 매출이 평균적으로 얼마나 차이 나는지 해석하기 쉽습니다.\nEarlyStopping은 검증 손실이 더 이상 개선되지 않을 때 학습을 조기에 중단하여 과적합을 줄이는 데 도움을 줍니다.",
    "scaffold": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\nfrom tensorflow.keras.callbacks import EarlyStopping\n\ntf.random.set_seed(42)\n\n# 여기에 답안을 작성하세요.\n\nprint('딥러닝 모델 학습 완료')",
    "steps": [
     {
      "line": "import tensorflow as tf",
      "parts": [
       "import",
       "tensorflow",
       "as",
       "tf"
      ],
      "bank": [
       "as",
       "tensorflow",
       "tf",
       "import"
      ]
     },
     {
      "line": "from tensorflow.keras.models import Sequential",
      "parts": [
       "from",
       "tensorflow.keras.models",
       "import",
       "Sequential"
      ],
      "bank": [
       "tensorflow.keras.models",
       "import",
       "from",
       "Sequential"
      ]
     },
     {
      "line": "from tensorflow.keras.layers import Dense, Dropout",
      "parts": [
       "from",
       "tensorflow.keras.layers",
       "import",
       "Dense,",
       "Dropout"
      ],
      "bank": [
       "from",
       "import",
       "Dropout",
       "tensorflow.keras.layers",
       "Dense,"
      ]
     },
     {
      "line": "from tensorflow.keras.callbacks import EarlyStopping",
      "parts": [
       "from",
       "tensorflow.keras.callbacks",
       "import",
       "EarlyStopping"
      ],
      "bank": [
       "EarlyStopping",
       "import",
       "from",
       "tensorflow.keras.callbacks"
      ]
     },
     {
      "line": "tf.random.set_seed(42)",
      "parts": [
       "tf",
       ".random",
       ".set_seed(",
       "42)"
      ],
      "bank": [
       ".set_seed(",
       ".random",
       "tf",
       "42)"
      ]
     },
     {
      "line": "model = Sequential([",
      "parts": [
       "model",
       "=",
       "Sequential(["
      ],
      "bank": [
       "=",
       "Sequential([",
       "model"
      ]
     },
     {
      "line": "    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),",
      "parts": [
       "Dense(",
       "64,",
       "activation='relu',",
       "input_shape",
       "=(",
       "X_train_scaled",
       ".shape[",
       "1],)),"
      ],
      "bank": [
       "Dense(",
       "input_shape",
       "1],)),",
       "=(",
       "X_train_scaled",
       "activation='relu',",
       "64,",
       ".shape["
      ]
     },
     {
      "line": "    Dropout(0.2),",
      "parts": [
       "Dropout(",
       "0.2),"
      ],
      "bank": [
       "Dropout(",
       "0.2),",
       "print("
      ]
     },
     {
      "line": "    Dense(32, activation='relu'),",
      "parts": [
       "Dense(",
       "32,",
       "activation",
       "=",
       "'relu'),"
      ],
      "bank": [
       "'relu'),",
       "=",
       "32,",
       "Dense(",
       "activation"
      ]
     },
     {
      "line": "    Dense(1, activation='linear') ])",
      "parts": [
       "Dense(",
       "1,",
       "activation",
       "=",
       "'linear')])"
      ],
      "bank": [
       "'linear')])",
       "1,",
       "activation",
       "=",
       "Dense("
      ]
     },
     {
      "line": "estop = EarlyStopping(",
      "parts": [
       "estop",
       "=",
       "EarlyStopping("
      ],
      "bank": [
       "=",
       "EarlyStopping(",
       "estop"
      ]
     },
     {
      "line": "    monitor='val_loss',",
      "parts": [
       "monitor",
       "=",
       "'val_loss',"
      ],
      "bank": [
       "'val_loss',",
       "monitor",
       "="
      ]
     },
     {
      "line": "    patience=10,",
      "parts": [
       "patience",
       "=",
       "10,"
      ],
      "bank": [
       "=",
       "patience",
       "10,"
      ]
     },
     {
      "line": "    restore_best_weights=True )",
      "parts": [
       "restore_best_weights",
       "=",
       "True)"
      ],
      "bank": [
       "restore_best_weights",
       "True)",
       "="
      ]
     },
     {
      "line": "model.compile(",
      "parts": [
       "model",
       ".compile("
      ],
      "bank": [
       ".compile(",
       "model",
       ".count()"
      ]
     },
     {
      "line": "    optimizer='adam',",
      "parts": [
       "optimizer",
       "=",
       "'adam',"
      ],
      "bank": [
       "=",
       "optimizer",
       "'adam',"
      ]
     },
     {
      "line": "    loss='mse',",
      "parts": [
       "loss",
       "=",
       "'mse',"
      ],
      "bank": [
       "=",
       "loss",
       "'mse',"
      ]
     },
     {
      "line": "    metrics=['mae'] )",
      "parts": [
       "metrics",
       "=[",
       "'mae'])"
      ],
      "bank": [
       "'mae'])",
       "=[",
       "metrics"
      ]
     },
     {
      "line": "history = model.fit(",
      "parts": [
       "history",
       "=",
       "model",
       ".fit("
      ],
      "bank": [
       "=",
       "history",
       ".fit(",
       "model"
      ]
     },
     {
      "line": "    X_train_scaled,",
      "parts": [
       "X_train_scaled",
       ","
      ],
      "bank": [
       ",",
       "X_train_scaled",
       "print("
      ]
     },
     {
      "line": "    y_train,",
      "parts": [
       "y_train",
       ","
      ],
      "bank": [
       ".mean()",
       ",",
       "y_train"
      ]
     },
     {
      "line": "    epochs=100,",
      "parts": [
       "epochs",
       "=",
       "100,"
      ],
      "bank": [
       "epochs",
       "100,",
       "="
      ]
     },
     {
      "line": "    batch_size=32,",
      "parts": [
       "batch_size",
       "=",
       "32,"
      ],
      "bank": [
       "=",
       "batch_size",
       "32,"
      ]
     },
     {
      "line": "    validation_data=(X_valid_scaled, y_valid),",
      "parts": [
       "validation_data",
       "=(",
       "X_valid_scaled,",
       "y_valid),"
      ],
      "bank": [
       "X_valid_scaled,",
       "=(",
       "y_valid),",
       "validation_data"
      ]
     },
     {
      "line": "    callbacks=[estop],",
      "parts": [
       "callbacks",
       "=[",
       "estop],"
      ],
      "bank": [
       "=[",
       "callbacks",
       "estop],"
      ]
     },
     {
      "line": "    verbose=0 )",
      "parts": [
       "verbose",
       "=",
       "0)"
      ],
      "bank": [
       "0)",
       "=",
       "verbose"
      ]
     },
     {
      "line": "print('딥러닝 모델 학습 완료')",
      "parts": [
       "print(",
       "'딥러닝 모델 학습 완료')"
      ],
      "bank": [
       "'딥러닝 모델 학습 완료')",
       "print(",
       "print("
      ]
     }
    ]
   },
   {
    "id": "14-1",
    "prompt": "학습 Loss와 검증 Loss를 하나의 그래프로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- history.history['loss']를 사용하세요.\n- history.history['val_loss']를 사용하세요.\n- 범례는 각각 'train loss', 'validation loss'로 표시하세요.\n- 그래프 제목은 'Model Loss'로 설정하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "plt.plot(history.history['loss'], label='train')\nplt.plot(history.history['val_loss'], label='val')\nplt.title('Model Loss')\nplt.xlabel('Epoch')\nplt.ylabel('Loss')\nplt.legend()\nplt.show()",
    "note": "학습 Loss와 검증 Loss를 함께 시각화하면 학습 과정에서 과적합이 발생했는지 확인할 수 있습니다.\n학습 Loss는 계속 감소하지만 검증 Loss가 증가한다면 과적합 가능성을 의심할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nplt.legend()\nplt.show()",
    "steps": [
     {
      "line": "plt.plot(history.history['loss'], label='train')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'loss'],",
       "label='train')"
      ],
      "bank": [
       ".plot(",
       ".history[",
       "history",
       "'loss'],",
       "label='train')",
       "plt"
      ]
     },
     {
      "line": "plt.plot(history.history['val_loss'], label='val')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'val_loss'],",
       "label='val')"
      ],
      "bank": [
       "history",
       ".history[",
       ".plot(",
       "plt",
       "label='val')",
       "'val_loss'],"
      ]
     },
     {
      "line": "plt.title('Model Loss')",
      "parts": [
       "plt",
       ".title(",
       "'Model Loss')"
      ],
      "bank": [
       "plt",
       "'Model Loss')",
       ".title("
      ]
     },
     {
      "line": "plt.xlabel('Epoch')",
      "parts": [
       "plt",
       ".xlabel(",
       "'Epoch')"
      ],
      "bank": [
       ".xlabel(",
       "plt",
       "'Epoch')"
      ]
     },
     {
      "line": "plt.ylabel('Loss')",
      "parts": [
       "plt",
       ".ylabel(",
       "'Loss')"
      ],
      "bank": [
       ".ylabel(",
       "plt",
       "'Loss')"
      ]
     },
     {
      "line": "plt.legend()",
      "parts": [
       "plt",
       ".legend()"
      ],
      "bank": [
       "plt",
       ".legend()",
       ".count()"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       ".count()",
       ".show()"
      ]
     }
    ]
   },
   {
    "id": "14-2",
    "prompt": "가장 낮은 검증 Loss와 해당 epoch를 출력하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "val_loss_list = history.history['val_loss']\nbest_val_loss = min(val_loss_list)\nbest_epoch = val_loss_list.index(best_val_loss) + 1\n\nprint('최저 검증 Loss:', round(best_val_loss, 4))\nprint('최저 검증 Loss epoch:', best_epoch)",
    "note": "검증 Loss가 가장 낮은 시점은 모델이 검증 데이터에 대해 가장 좋은 성능을 보인 시점입니다.\nEarlyStopping에서 restore_best_weights=True를 설정했기 때문에 최종 모델은 검증 Loss가 가장 낮았던 시점의 가중치로 복원됩니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('최저 검증 Loss:', round(best_val_loss, 4))\nprint('최저 검증 Loss epoch:', best_epoch)",
    "steps": [
     {
      "line": "val_loss_list = history.history['val_loss']",
      "parts": [
       "val_loss_list",
       "=",
       "history",
       ".history[",
       "'val_loss']"
      ],
      "bank": [
       "history",
       "=",
       "val_loss_list",
       "'val_loss']",
       ".history["
      ]
     },
     {
      "line": "best_val_loss = min(val_loss_list)",
      "parts": [
       "best_val_loss",
       "=",
       "min(",
       "val_loss_list)"
      ],
      "bank": [
       "val_loss_list)",
       "best_val_loss",
       "min(",
       "="
      ]
     },
     {
      "line": "best_epoch = val_loss_list.index(best_val_loss) + 1",
      "parts": [
       "best_epoch",
       "=",
       "val_loss_list",
       ".index(",
       "best_val_loss)",
       "+",
       "1"
      ],
      "bank": [
       ".index(",
       "1",
       "val_loss_list",
       "best_val_loss)",
       "=",
       "best_epoch",
       "+"
      ]
     },
     {
      "line": "print('최저 검증 Loss:', round(best_val_loss, 4))",
      "parts": [
       "print(",
       "'최저 검증 Loss:',",
       "round(",
       "best_val_loss,",
       "4))"
      ],
      "bank": [
       "'최저 검증 Loss:',",
       "4))",
       "round(",
       "print(",
       "best_val_loss,"
      ]
     },
     {
      "line": "print('최저 검증 Loss epoch:', best_epoch)",
      "parts": [
       "print(",
       "'최저 검증 Loss epoch:',",
       "best_epoch)"
      ],
      "bank": [
       "'최저 검증 Loss epoch:',",
       "best_epoch)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "14-3",
    "prompt": "딥러닝 모델의 검증 MAE를 평가하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)\n\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 MAE:', round(dl_mae, 4))",
    "note": "model.evaluate()는 학습이 끝난 모델을 검증 데이터로 평가합니다.\nMAE는 실제 매출과 예측 매출의 평균 절대 오차이므로 매출 예측 문제에서 직관적으로 해석하기 좋은 지표입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 MAE:', round(dl_mae, 4))",
    "steps": [
     {
      "line": "dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)",
      "parts": [
       "dl_loss,",
       "dl_mae=model",
       ".evaluate(",
       "X_valid_scaled,",
       "y_valid,",
       "verbose=0)"
      ],
      "bank": [
       "verbose=0)",
       "dl_mae=model",
       "X_valid_scaled,",
       "dl_loss,",
       ".evaluate(",
       "y_valid,"
      ]
     },
     {
      "line": "print('검증 Loss:', round(dl_loss, 4))",
      "parts": [
       "print(",
       "'검증 Loss:',",
       "round(",
       "dl_loss,",
       "4))"
      ],
      "bank": [
       "'검증 Loss:',",
       "4))",
       "print(",
       "round(",
       "dl_loss,"
      ]
     },
     {
      "line": "print('검증 MAE:', round(dl_mae, 4))",
      "parts": [
       "print(",
       "'검증 MAE:',",
       "round(",
       "dl_mae,",
       "4))"
      ],
      "bank": [
       "round(",
       "dl_mae,",
       "print(",
       "'검증 MAE:',",
       "4))"
      ]
     }
    ]
   }
  ]
 },
 {
  "n": 4,
  "title": "신용카드 연체 예측",
  "taskType": "이진 분류",
  "filename": "credit.csv",
  "questions": [
   {
    "id": "1",
    "prompt": "신용카드 연체 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.\n\n조건은 다음과 같습니다.\n\n- pandas는 pd로 불러오세요.\n- numpy는 np로 불러오세요.\n- matplotlib.pyplot은 plt로 불러오세요.\n- seaborn은 sns로 불러오세요.\n- 경고 메시지는 출력되지 않도록 설정하세요.",
    "context": "",
    "solution": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport warnings\nwarnings.filterwarnings('ignore')",
    "note": "데이터 분석에는 pandas, 수치 연산에는 numpy, 시각화에는 matplotlib과 seaborn을 사용합니다. warning의 filterwarnings를 ignore로 설정하여 불필요한 경고 메시지를 출력하지 않게 할 수 있습니다.",
    "steps": [
     {
      "line": "import pandas as pd",
      "parts": [
       "import",
       "pandas",
       "as",
       "pd"
      ],
      "bank": [
       "pandas",
       "as",
       "pd",
       "import"
      ]
     },
     {
      "line": "import numpy as np",
      "parts": [
       "import",
       "numpy",
       "as",
       "np"
      ],
      "bank": [
       "as",
       "numpy",
       "import",
       "np"
      ]
     },
     {
      "line": "import matplotlib.pyplot as plt",
      "parts": [
       "import",
       "matplotlib.pyplot",
       "as",
       "plt"
      ],
      "bank": [
       "as",
       "import",
       "plt",
       "matplotlib.pyplot"
      ]
     },
     {
      "line": "import seaborn as sns",
      "parts": [
       "import",
       "seaborn",
       "as",
       "sns"
      ],
      "bank": [
       "seaborn",
       "as",
       "sns",
       "import"
      ]
     },
     {
      "line": "import warnings",
      "parts": [
       "import",
       "warnings"
      ],
      "bank": [
       "import",
       ".count()",
       "warnings"
      ]
     },
     {
      "line": "warnings.filterwarnings('ignore')",
      "parts": [
       "warnings",
       ".filterwarnings(",
       "'ignore')"
      ],
      "bank": [
       "warnings",
       "'ignore')",
       ".filterwarnings("
      ]
     }
    ]
   },
   {
    "id": "2",
    "prompt": "credit.csv 파일을 불러와 credit_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.\n\n조건은 다음과 같습니다.\n\n- pd.read_csv()를 사용하세요.\n- 데이터프레임 변수명은 credit_df로 지정하세요.\n- 데이터의 크기를 출력하세요.\n- 앞 5개 행을 출력하세요.\n- 컬럼별 결측치 개수를 출력하세요.\n- 타깃 변수 default의 클래스별 개수와 비율을 출력하세요.",
    "context": "",
    "solution": "credit_df = pd.read_csv('credit.csv')\n\nprint('데이터 크기:', credit_df.shape)\ndisplay(credit_df.head())\n\nprint('\\n결측치 개수')\nprint(credit_df.isnull().sum())\n\nprint('\\ndefault 클래스 개수')\nprint(credit_df['default'].value_counts())\n\nprint('\\ndefault 클래스 비율')\nprint(credit_df['default'].value_counts(normalize=True).round(3))",
    "note": "이 데이터는 900명의 신용카드 고객 정보와 12개의 컬럼으로 구성되어 있습니다.\n타깃 변수 default는 정상 고객 0, 연체 고객 1을 의미합니다.\n연체 고객 비율은 약 29.3%로, 정상 고객이 더 많은 데이터입니다.\n따라서 모델 평가 시 Accuracy뿐 아니라 연체 고객을 얼마나 잘 찾아내는지 확인하는 Recall도 중요합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('데이터 크기:', credit_df.shape)\ndisplay(credit_df.head())\n\nprint('\\n결측치 개수')\n# 여기에 답안을 작성하세요.\n\nprint('\\ndefault 클래스 개수')\n# 여기에 답안을 작성하세요.\n\nprint('\\ndefault 클래스 비율')\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "credit_df = pd.read_csv('credit.csv')",
      "parts": [
       "credit_df",
       "=",
       "pd",
       ".read_csv(",
       "'credit.csv')"
      ],
      "bank": [
       "credit_df",
       "'credit.csv')",
       ".read_csv(",
       "pd",
       "="
      ]
     },
     {
      "line": "print('데이터 크기:', credit_df.shape)",
      "parts": [
       "print(",
       "'데이터 크기:',",
       "credit_df",
       ".shape)"
      ],
      "bank": [
       "'데이터 크기:',",
       "print(",
       ".shape)",
       "credit_df"
      ]
     },
     {
      "line": "display(credit_df.head())",
      "parts": [
       "display(",
       "credit_df",
       ".head())"
      ],
      "bank": [
       "credit_df",
       ".head())",
       "display("
      ]
     },
     {
      "line": "print('\\n결측치 개수')",
      "parts": [
       "print(",
       "'\\n결측치 개수')"
      ],
      "bank": [
       "'\\n결측치 개수')",
       "print(",
       ".mean()"
      ]
     },
     {
      "line": "print(credit_df.isnull().sum())",
      "parts": [
       "print(",
       "credit_df",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       ".isnull()",
       ".sum())",
       "print(",
       "credit_df"
      ]
     },
     {
      "line": "print('\\ndefault 클래스 개수')",
      "parts": [
       "print(",
       "'\\ndefault 클래스 개수')"
      ],
      "bank": [
       "print(",
       "'\\ndefault 클래스 개수')",
       "print("
      ]
     },
     {
      "line": "print(credit_df['default'].value_counts())",
      "parts": [
       "print(",
       "credit_df[",
       "'default']",
       ".value_counts())"
      ],
      "bank": [
       "print(",
       ".value_counts())",
       "credit_df[",
       "'default']"
      ]
     },
     {
      "line": "print('\\ndefault 클래스 비율')",
      "parts": [
       "print(",
       "'\\ndefault 클래스 비율')"
      ],
      "bank": [
       "'\\ndefault 클래스 비율')",
       "print(",
       ".mean()"
      ]
     },
     {
      "line": "print(credit_df['default'].value_counts(normalize=True).round(3))",
      "parts": [
       "print(",
       "credit_df[",
       "'default']",
       ".value_counts(",
       "normalize=True)",
       ".round(",
       "3))"
      ],
      "bank": [
       ".round(",
       "normalize=True)",
       "print(",
       "'default']",
       "credit_df[",
       "3))",
       ".value_counts("
      ]
     }
    ]
   },
   {
    "id": "3-1",
    "prompt": "default별 utilization_pct 분포를 바이올린 플롯으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.violinplot()을 사용하세요.\n- x축은 default, y축은 utilization_pct로 설정하세요.\n- 그래프 제목은 '연체 여부에 따른 신용 한도 사용률 분포'로 설정하세요.",
    "context": "신용 한도 사용률이 연체 여부와 어떤 관계가 있는지 확인하려 합니다.",
    "solution": "sns.violinplot(data=credit_df, x='default', y='utilization_pct')\nplt.title('연체 여부에 따른 신용 한도 사용률 분포')\nplt.show()",
    "note": "바이올린 플롯은 그룹별 분포의 형태와 밀도를 함께 확인할 수 있는 시각화 방법입니다.",
    "steps": [
     {
      "line": "sns.violinplot(data=credit_df, x='default', y='utilization_pct')",
      "parts": [
       "sns",
       ".violinplot(",
       "data=credit_df,",
       "x='default',",
       "y='utilization_pct')"
      ],
      "bank": [
       "sns",
       "data=credit_df,",
       "y='utilization_pct')",
       ".violinplot(",
       "x='default',"
      ]
     },
     {
      "line": "plt.title('연체 여부에 따른 신용 한도 사용률 분포')",
      "parts": [
       "plt",
       ".title(",
       "'연체 여부에 따른 신용 한도 사용률 분포')"
      ],
      "bank": [
       ".title(",
       "'연체 여부에 따른 신용 한도 사용률 분포')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       "plt",
       ".mean()",
       ".show()"
      ]
     }
    ]
   },
   {
    "id": "3-2",
    "prompt": "default별 신용 한도 사용률 중앙값을 계산하세요.",
    "context": "신용 한도 사용률이 연체 여부와 어떤 관계가 있는지 확인하려 합니다.",
    "solution": "util_median = credit_df.groupby('default')['utilization_pct'].median()\nprint(util_median)",
    "note": "정상 고객의 신용 한도 사용률 중앙값은 51.45이고, 연체 고객의 중앙값은 81.40입니다.\n따라서 이 데이터에서는 연체 고객 그룹의 신용 한도 사용률이 더 높은 경향을 보입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(util_median)",
    "steps": [
     {
      "line": "util_median = credit_df.groupby('default')['utilization_pct'].median()",
      "parts": [
       "util_median",
       "=",
       "credit_df",
       ".groupby(",
       "'default')[",
       "'utilization_pct']",
       ".median()"
      ],
      "bank": [
       "util_median",
       "'default')[",
       ".median()",
       ".groupby(",
       "'utilization_pct']",
       "credit_df",
       "="
      ]
     },
     {
      "line": "print(util_median)",
      "parts": [
       "print(",
       "util_median)"
      ],
      "bank": [
       ".mean()",
       "print(",
       "util_median)"
      ]
     }
    ]
   },
   {
    "id": "4-1",
    "prompt": "default별 income_man 분포를 박스플롯으로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- sns.boxplot()을 사용하세요.\n- x축은 default, y축은 income_man으로 설정하세요.\n- 그래프 제목은 '연체 여부에 따른 연 소득 분포'로 설정하세요.",
    "context": "연 소득이 연체 여부와 뚜렷한 관련이 있는지 확인하려 합니다.",
    "solution": "sns.boxplot(data=credit_df, x='default', y='income_man')\nplt.title('연체 여부에 따른 연 소득 분포')\nplt.show()",
    "note": "박스플롯은 그룹별 중앙값, 사분위수, 이상치 여부를 확인하는 데 유용합니다.",
    "steps": [
     {
      "line": "sns.boxplot(data=credit_df, x='default', y='income_man')",
      "parts": [
       "sns",
       ".boxplot(",
       "data=credit_df,",
       "x='default',",
       "y='income_man')"
      ],
      "bank": [
       "x='default',",
       ".boxplot(",
       "y='income_man')",
       "data=credit_df,",
       "sns"
      ]
     },
     {
      "line": "plt.title('연체 여부에 따른 연 소득 분포')",
      "parts": [
       "plt",
       ".title(",
       "'연체 여부에 따른 연 소득 분포')"
      ],
      "bank": [
       "'연체 여부에 따른 연 소득 분포')",
       "plt",
       ".title("
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       ".mean()",
       "plt"
      ]
     }
    ]
   },
   {
    "id": "4-2",
    "prompt": "default별 연 소득 평균과 중앙값을 계산하고 해석하세요.",
    "context": "연 소득이 연체 여부와 뚜렷한 관련이 있는지 확인하려 합니다.",
    "solution": "income_stat = credit_df.groupby('default')['income_man'].agg(['mean', 'median'])\nprint(income_stat)",
    "note": "정상 고객과 연체 고객의 연 소득 평균과 중앙값은 거의 비슷합니다.\n정상 고객의 중앙값이 354.0, 연체 고객의 중앙값이 353.0으로 차이가 매우 작습니다.\n따라서 이 데이터에서는 연 소득만으로 연체 여부를 뚜렷하게 구분하기 어렵습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint(income_stat)",
    "steps": [
     {
      "line": "income_stat = credit_df.groupby('default')['income_man'].agg(['mean', 'median'])",
      "parts": [
       "income_stat",
       "=",
       "credit_df",
       ".groupby(",
       "'default')[",
       "'income_man']",
       ".agg([",
       "'mean',",
       "'median'])"
      ],
      "bank": [
       "'default')[",
       "'mean',",
       "income_stat",
       "'median'])",
       ".groupby(",
       "credit_df",
       "=",
       "'income_man']",
       ".agg(["
      ]
     },
     {
      "line": "print(income_stat)",
      "parts": [
       "print(",
       "income_stat)"
      ],
      "bank": [
       ".count()",
       "print(",
       "income_stat)"
      ]
     }
    ]
   },
   {
    "id": "5",
    "prompt": "income_man과 education_level 컬럼에 결측치가 존재합니다. 모델 학습을 위해 결측치를 처리하세요.\n\n조건은 다음과 같습니다.\n\n- 결측치 처리 전 컬럼별 결측치 개수를 출력하세요.\n- income_man의 결측치는 중앙값으로 대체하세요.\n- education_level의 결측치는 최빈값으로 대체하세요.\n- 결측치 처리 후 전체 결측치 개수를 출력하세요.\n- 대체에 사용한 중앙값과 최빈값을 출력하세요.",
    "context": "",
    "solution": "print('처리 전 결측치 개수')\nprint(credit_df.isnull().sum())\n\nincome_median = credit_df['income_man'].median()\neducation_mode = credit_df['education_level'].mode()[0]\n\nprint('income_man 중앙값:', income_median)\nprint('education_level 최빈값:', education_mode)\n\ncredit_df['income_man'] = credit_df['income_man'].fillna(income_median)\ncredit_df['education_level'] = credit_df['education_level'].fillna(education_mode)\n\nprint('\\n처리 후 전체 결측치 수:', credit_df.isnull().sum().sum())",
    "note": "수치형 변수인 income_man은 중앙값으로 결측치를 대체했습니다.\n범주형 변수인 education_level은 가장 많이 등장한 값인 최빈값으로 대체했습니다.\n결측치 처리 후에는 전체 결측치 수가 0인지 반드시 확인해야 합니다.",
    "scaffold": "print('처리 전 결측치 개수')\n# 여기에 답안을 작성하세요.\n\nprint('income_man 중앙값:', income_median)\nprint('education_level 최빈값:', education_mode)\n\n# 여기에 답안을 작성하세요.\nprint('\\n처리 후 전체 결측치 수:', credit_df.isnull().sum().sum())",
    "steps": [
     {
      "line": "print('처리 전 결측치 개수')",
      "parts": [
       "print(",
       "'처리 전 결측치 개수')"
      ],
      "bank": [
       ".count()",
       "print(",
       "'처리 전 결측치 개수')"
      ]
     },
     {
      "line": "print(credit_df.isnull().sum())",
      "parts": [
       "print(",
       "credit_df",
       ".isnull()",
       ".sum())"
      ],
      "bank": [
       "credit_df",
       "print(",
       ".isnull()",
       ".sum())"
      ]
     },
     {
      "line": "income_median = credit_df['income_man'].median()",
      "parts": [
       "income_median",
       "=",
       "credit_df[",
       "'income_man']",
       ".median()"
      ],
      "bank": [
       "income_median",
       "'income_man']",
       ".median()",
       "=",
       "credit_df["
      ]
     },
     {
      "line": "education_mode = credit_df['education_level'].mode()[0]",
      "parts": [
       "education_mode",
       "=",
       "credit_df[",
       "'education_level']",
       ".mode()[",
       "0]"
      ],
      "bank": [
       "=",
       "credit_df[",
       "'education_level']",
       ".mode()[",
       "0]",
       "education_mode"
      ]
     },
     {
      "line": "print('income_man 중앙값:', income_median)",
      "parts": [
       "print(",
       "'income_man 중앙값:',",
       "income_median)"
      ],
      "bank": [
       "'income_man 중앙값:',",
       "print(",
       "income_median)"
      ]
     },
     {
      "line": "print('education_level 최빈값:', education_mode)",
      "parts": [
       "print(",
       "'education_level 최빈값:',",
       "education_mode)"
      ],
      "bank": [
       "education_mode)",
       "'education_level 최빈값:',",
       "print("
      ]
     },
     {
      "line": "credit_df['income_man'] = credit_df['income_man'].fillna(income_median)",
      "parts": [
       "credit_df[",
       "'income_man']",
       "=",
       "credit_df[",
       "'income_man']",
       ".fillna(",
       "income_median)"
      ],
      "bank": [
       "credit_df[",
       ".fillna(",
       "credit_df[",
       "'income_man']",
       "'income_man']",
       "income_median)",
       "="
      ]
     },
     {
      "line": "credit_df['education_level'] = credit_df['education_level'].fillna(education_mode)",
      "parts": [
       "credit_df[",
       "'education_level']",
       "=",
       "credit_df[",
       "'education_level']",
       ".fillna(",
       "education_mode)"
      ],
      "bank": [
       "credit_df[",
       "credit_df[",
       "=",
       ".fillna(",
       "'education_level']",
       "education_mode)",
       "'education_level']"
      ]
     },
     {
      "line": "print('\\n처리 후 전체 결측치 수:', credit_df.isnull().sum().sum())",
      "parts": [
       "print(",
       "'\\n처리 후 전체 결측치 수:',",
       "credit_df",
       ".isnull()",
       ".sum()",
       ".sum())"
      ],
      "bank": [
       "print(",
       ".sum()",
       ".sum())",
       "'\\n처리 후 전체 결측치 수:',",
       "credit_df",
       ".isnull()"
      ]
     }
    ]
   },
   {
    "id": "6",
    "prompt": "머신러닝 모델이 범주형 변수를 학습할 수 있도록 원-핫 인코딩을 수행하세요.\n\n조건은 다음과 같습니다.\n\n- 인코딩 대상 컬럼은 education_level, marital_status입니다.\n- pd.get_dummies()를 사용하세요.\n- drop_first=True를 설정하세요.\n- 결과는 credit_encoded 변수에 저장하세요.",
    "context": "",
    "solution": "credit_encoded = pd.get_dummies(\n    credit_df,\n    columns=['education_level', 'marital_status'],\n    drop_first=True )\n\nprint('인코딩 후 데이터 크기:', credit_encoded.shape)\nprint(credit_encoded.columns)",
    "note": "문자열 형태의 범주형 변수는 대부분의 머신러닝 모델에 그대로 입력하기 어렵습니다.\npd.get_dummies()를 사용하면 범주형 변수를 0과 1로 이루어진 더미 변수로 변환할 수 있습니다.\ndrop_first=True는 다중공선성 문제를 줄이기 위해 첫 번째 범주를 제거하는 옵션입니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('인코딩 후 데이터 크기:', credit_encoded.shape)\nprint(credit_encoded.columns)",
    "steps": [
     {
      "line": "credit_encoded = pd.get_dummies(",
      "parts": [
       "credit_encoded",
       "=",
       "pd",
       ".get_dummies("
      ],
      "bank": [
       "=",
       ".get_dummies(",
       "credit_encoded",
       "pd"
      ]
     },
     {
      "line": "    credit_df,",
      "parts": [
       "credit_df",
       ","
      ],
      "bank": [
       ",",
       "credit_df",
       "print("
      ]
     },
     {
      "line": "    columns=['education_level', 'marital_status'],",
      "parts": [
       "columns",
       "=[",
       "'education_level',",
       "'marital_status'],"
      ],
      "bank": [
       "=[",
       "columns",
       "'marital_status'],",
       "'education_level',"
      ]
     },
     {
      "line": "    drop_first=True )",
      "parts": [
       "drop_first",
       "=",
       "True)"
      ],
      "bank": [
       "=",
       "True)",
       "drop_first"
      ]
     },
     {
      "line": "print('인코딩 후 데이터 크기:', credit_encoded.shape)",
      "parts": [
       "print(",
       "'인코딩 후 데이터 크기:',",
       "credit_encoded",
       ".shape)"
      ],
      "bank": [
       "'인코딩 후 데이터 크기:',",
       ".shape)",
       "print(",
       "credit_encoded"
      ]
     },
     {
      "line": "print(credit_encoded.columns)",
      "parts": [
       "print(",
       "credit_encoded",
       ".columns)"
      ],
      "bank": [
       "credit_encoded",
       ".columns)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "7-1",
    "prompt": "피처와 타깃을 분리하세요.\n\n조건은 다음과 같습니다.\n\n- default 컬럼은 타깃 변수 y로 저장하세요.\n- 나머지 컬럼은 피처 변수 X로 저장하세요.",
    "context": "default를 예측하기 위해 피처와 타깃을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.",
    "solution": "from sklearn.model_selection import train_test_split\n\nX = credit_encoded.drop('default', axis=1)\ny = credit_encoded['default']",
    "note": "데이터를 특성(X)과 타겟(y)으로 분리하는 단계입니다. \n- X = credit_encoded.drop('default', axis=1): 열을 제외한 나머지 모든 열을 입력 특성(feature)으로 사용\n- y = credit_encoded['default']: 'default' 열을 예측 대상(target/label)으로 사용",
    "scaffold": "from sklearn.model_selection import train_test_split\n\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "from sklearn.model_selection import train_test_split",
      "parts": [
       "from",
       "sklearn.model_selection",
       "import",
       "train_test_split"
      ],
      "bank": [
       "sklearn.model_selection",
       "from",
       "import",
       "train_test_split"
      ]
     },
     {
      "line": "X = credit_encoded.drop('default', axis=1)",
      "parts": [
       "X",
       "=",
       "credit_encoded",
       ".drop(",
       "'default',",
       "axis=1)"
      ],
      "bank": [
       "axis=1)",
       ".drop(",
       "'default',",
       "=",
       "credit_encoded",
       "X"
      ]
     },
     {
      "line": "y = credit_encoded['default']",
      "parts": [
       "y",
       "=",
       "credit_encoded[",
       "'default']"
      ],
      "bank": [
       "=",
       "'default']",
       "credit_encoded[",
       "y"
      ]
     }
    ]
   },
   {
    "id": "7-2",
    "prompt": "학습용과 검증용 데이터를 나누세요.\n\n조건은 다음과 같습니다.\n\n- train_test_split()을 사용하세요.\n- 검증 데이터 비율은 20%로 설정하세요.\n- random_state=42를 설정하세요.\n- 클래스 비율을 유지하세요.",
    "context": "default를 예측하기 위해 피처와 타깃을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.",
    "solution": "X_train, X_valid, y_train, y_valid = train_test_split(\n    X,\n    y,\n    test_size=0.2,\n    random_state=42,\n    stratify=y)\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "note": "train_test_split을 사용해 학습용/테스트용(또는 검증용) 데이터로 분할합니다.\nstratify=y를 사용하면 default 클래스의 비율(불균형 정도)을 train/valid 세트에 동일하게 유지할 수 있어, 클래스 불균형이 있는 데이터에서 특히 권장됩니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('학습 세트:', X_train.shape)\nprint('검증 세트:', X_valid.shape)",
    "steps": [
     {
      "line": "X_train, X_valid, y_train, y_valid = train_test_split(",
      "parts": [
       "X_train,",
       "X_valid,",
       "y_train,",
       "y_valid=train_test_split("
      ],
      "bank": [
       "y_valid=train_test_split(",
       "X_train,",
       "X_valid,",
       "y_train,"
      ]
     },
     {
      "line": "    X,",
      "parts": [
       "X",
       ","
      ],
      "bank": [
       "X",
       ",",
       "print("
      ]
     },
     {
      "line": "    y,",
      "parts": [
       "y",
       ","
      ],
      "bank": [
       ".sum()",
       "y",
       ","
      ]
     },
     {
      "line": "    test_size=0.2,",
      "parts": [
       "test_size",
       "=",
       "0.2,"
      ],
      "bank": [
       "0.2,",
       "test_size",
       "="
      ]
     },
     {
      "line": "    random_state=42,",
      "parts": [
       "random_state",
       "=",
       "42,"
      ],
      "bank": [
       "42,",
       "=",
       "random_state"
      ]
     },
     {
      "line": "    stratify=y)",
      "parts": [
       "stratify",
       "=",
       "y)"
      ],
      "bank": [
       "=",
       "y)",
       "stratify"
      ]
     },
     {
      "line": "print('학습 세트:', X_train.shape)",
      "parts": [
       "print(",
       "'학습 세트:',",
       "X_train",
       ".shape)"
      ],
      "bank": [
       "X_train",
       "'학습 세트:',",
       "print(",
       ".shape)"
      ]
     },
     {
      "line": "print('검증 세트:', X_valid.shape)",
      "parts": [
       "print(",
       "'검증 세트:',",
       "X_valid",
       ".shape)"
      ],
      "bank": [
       "'검증 세트:',",
       "X_valid",
       ".shape)",
       "print("
      ]
     }
    ]
   },
   {
    "id": "7-3",
    "prompt": "검증 데이터(y_valid)의 클래스별 비율을 출력하세요.\n\n조건은 다음과 같습니다.\n- 전체 합이 1이 되도록 비율로 변환하세요.\n- 소숫점 셋째 자리까지 반올림하여 출력하세요.",
    "context": "default를 예측하기 위해 피처와 타깃을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.",
    "solution": "print('\\n검증 데이터 클래스 비율')\nprint(y_valid.value_counts(normalize=True).round(3))",
    "note": "검증 데이터(y_valid)의 클래스별 비율을 출력하는 코드입니다.\n\n- y_valid.value_counts(): 각 클래스(0, 1)의 개수를 셈\n- normalize=True: 개수를 전체 합이 1이 되도록 비율로 변환 (각 클래스의 상대 빈도)\n- round(3): 소수점 셋째 자리까지 반올림\n\n이를 통해 검증 데이터에서 default=0(정상)과 default=1(부도)의 비율이 어떻게 분포되어 있는지 확인할 수 있습니다.\n이 코드는 보통 train_test_split에서 stratify=y를 적용했는지 확인하거나, 클래스 불균형 정도를 점검하는 용도로 사용됩니다. 만약 비율이 한쪽으로 크게 치우쳐 있다면(예: 0.8 / 0.2), 앞서 언급한 accuracy의 한계를 고려해 precision, recall, F1-score 등을 함께 봐야 한다는 신호가 됩니다.",
    "scaffold": "print('\\n검증 데이터 클래스 비율')\n# 여기에 답안을 작성하세요.",
    "steps": [
     {
      "line": "print('\\n검증 데이터 클래스 비율')",
      "parts": [
       "print(",
       "'\\n검증 데이터 클래스 비율')"
      ],
      "bank": [
       ".count()",
       "print(",
       "'\\n검증 데이터 클래스 비율')"
      ]
     },
     {
      "line": "print(y_valid.value_counts(normalize=True).round(3))",
      "parts": [
       "print(",
       "y_valid",
       ".value_counts(",
       "normalize=True)",
       ".round(",
       "3))"
      ],
      "bank": [
       ".round(",
       "3))",
       "normalize=True)",
       "y_valid",
       "print(",
       ".value_counts("
      ]
     }
    ]
   },
   {
    "id": "8-1",
    "prompt": "각 특성을 평균 0, 표준편차 1로 변환하세요.\n\n조건은 다음과 같습니다.\n\n- StandardScaler를 import하세요.\n- ss 변수에 StandardScaler() 객체를 생성하세요.\n- 훈련 데이터에는 fit_transform()을 적용하세요.\n- 검증 데이터에는 transform()만 적용하세요.\n- 결과는 각각 X_train_scaled, X_valid_scaled에 저장하세요.",
    "context": "스케일링과 데이터 누수 방지를 위해 특성 데이터의 스케일을 표준화(Standardization)하려고 합니다.",
    "solution": "from sklearn.preprocessing import StandardScaler\n\nss = StandardScaler()\n\nX_train_scaled = ss.fit_transform(X_train)\nX_valid_scaled = ss.transform(X_valid)\n\nprint('훈련 데이터 평균:', round(X_train_scaled.mean(), 4))\nprint('훈련 데이터 표준편차:', round(X_train_scaled.std(), 4))",
    "note": "훈련 데이터에는 스케일링 기준을 학습해야 하므로 fit_transform()을 사용합니다.\n검증 데이터에는 훈련 데이터에서 학습된 기준을 그대로 적용해야 하므로 transform()만 사용합니다.\n검증 데이터에 fit_transform()을 사용하면 검증 데이터의 통계 정보가 반영되어 데이터 누수가 발생할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('훈련 데이터 평균:', round(X_train_scaled.mean(), 4))\nprint('훈련 데이터 표준편차:', round(X_train_scaled.std(), 4))",
    "steps": [
     {
      "line": "from sklearn.preprocessing import StandardScaler",
      "parts": [
       "from",
       "sklearn.preprocessing",
       "import",
       "StandardScaler"
      ],
      "bank": [
       "StandardScaler",
       "sklearn.preprocessing",
       "import",
       "from"
      ]
     },
     {
      "line": "ss = StandardScaler()",
      "parts": [
       "ss",
       "=",
       "StandardScaler()"
      ],
      "bank": [
       "=",
       "ss",
       "StandardScaler()"
      ]
     },
     {
      "line": "X_train_scaled = ss.fit_transform(X_train)",
      "parts": [
       "X_train_scaled",
       "=",
       "ss",
       ".fit_transform(",
       "X_train)"
      ],
      "bank": [
       "ss",
       ".fit_transform(",
       "=",
       "X_train)",
       "X_train_scaled"
      ]
     },
     {
      "line": "X_valid_scaled = ss.transform(X_valid)",
      "parts": [
       "X_valid_scaled",
       "=",
       "ss",
       ".transform(",
       "X_valid)"
      ],
      "bank": [
       "X_valid_scaled",
       "X_valid)",
       ".transform(",
       "ss",
       "="
      ]
     },
     {
      "line": "print('훈련 데이터 평균:', round(X_train_scaled.mean(), 4))",
      "parts": [
       "print(",
       "'훈련 데이터 평균:',",
       "round(",
       "X_train_scaled",
       ".mean(),",
       "4))"
      ],
      "bank": [
       "'훈련 데이터 평균:',",
       "X_train_scaled",
       ".mean(),",
       "round(",
       "4))",
       "print("
      ]
     },
     {
      "line": "print('훈련 데이터 표준편차:', round(X_train_scaled.std(), 4))",
      "parts": [
       "print(",
       "'훈련 데이터 표준편차:',",
       "round(",
       "X_train_scaled",
       ".std(),",
       "4))"
      ],
      "bank": [
       "'훈련 데이터 표준편차:',",
       "4))",
       ".std(),",
       "print(",
       "round(",
       "X_train_scaled"
      ]
     }
    ]
   },
   {
    "id": "8-2",
    "prompt": "스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.",
    "context": "스케일링과 데이터 누수 방지를 위해 특성 데이터의 스케일을 표준화(Standardization)하려고 합니다.",
    "solution": "print(round(np.max(X_valid_scaled)))",
    "note": "StandardScaler는 값을 0과 1 사이로 바꾸는 방법이 아닙니다.\n평균을 0, 표준편차를 1로 맞추는 표준화 방법이므로 변환 후에도 1보다 큰 값이 나올 수 있습니다.",
    "steps": [
     {
      "line": "print(round(np.max(X_valid_scaled)))",
      "parts": [
       "print(",
       "round(",
       "np",
       ".max(",
       "X_valid_scaled)))"
      ],
      "bank": [
       ".max(",
       "np",
       "round(",
       "print(",
       "X_valid_scaled)))"
      ]
     }
    ]
   },
   {
    "id": "9-1",
    "prompt": "DecisionTreeClassifier 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- DecisionTreeClassifier를 사용하세요.\n- 모델은 model_dt 변수에 저장하세요.\n- max_depth=5를 설정하세요.\n- min_samples_split=3을 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "신용카드 연체 여부를 예측하기 위해 두 개의 분류 모델을 학습하세요.",
    "solution": "from sklearn.tree import DecisionTreeClassifier\n\nmodel_dt = DecisionTreeClassifier(\n    max_depth=5,\n    min_samples_split=3,\n    random_state=42 )\n\nmodel_dt.fit(X_train_scaled, y_train)\nprint('DecisionTreeClassifier 학습 완료')",
    "note": "DecisionTreeClassifier는 조건 분기를 통해 클래스를 예측하는 분류 모델입니다.\nmax_depth는 트리의 최대 깊이를 제한하여 과적합을 줄이는 데 사용할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint('DecisionTreeClassifier 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.tree import DecisionTreeClassifier",
      "parts": [
       "from",
       "sklearn.tree",
       "import",
       "DecisionTreeClassifier"
      ],
      "bank": [
       "DecisionTreeClassifier",
       "from",
       "sklearn.tree",
       "import"
      ]
     },
     {
      "line": "model_dt = DecisionTreeClassifier(",
      "parts": [
       "model_dt",
       "=",
       "DecisionTreeClassifier("
      ],
      "bank": [
       "DecisionTreeClassifier(",
       "model_dt",
       "="
      ]
     },
     {
      "line": "    max_depth=5,",
      "parts": [
       "max_depth",
       "=",
       "5,"
      ],
      "bank": [
       "=",
       "5,",
       "max_depth"
      ]
     },
     {
      "line": "    min_samples_split=3,",
      "parts": [
       "min_samples_split",
       "=",
       "3,"
      ],
      "bank": [
       "=",
       "3,",
       "min_samples_split"
      ]
     },
     {
      "line": "    random_state=42 )",
      "parts": [
       "random_state",
       "=",
       "42)"
      ],
      "bank": [
       "random_state",
       "42)",
       "="
      ]
     },
     {
      "line": "model_dt.fit(X_train_scaled, y_train)",
      "parts": [
       "model_dt",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       ".fit(",
       "X_train_scaled,",
       "y_train)",
       "model_dt"
      ]
     },
     {
      "line": "print('DecisionTreeClassifier 학습 완료')",
      "parts": [
       "print(",
       "'DecisionTreeClassifier 학습 완료')"
      ],
      "bank": [
       "'DecisionTreeClassifier 학습 완료')",
       "print(",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "9-2",
    "prompt": "RandomForestClassifier 모델을 학습하세요.\n\n조건은 다음과 같습니다.\n\n- RandomForestClassifier를 사용하세요.\n- 모델은 model_rf 변수에 저장하세요.\n- n_estimators=100을 설정하세요.\n- max_depth=5를 설정하세요.\n- random_state=42를 설정하세요.\n- 학습 데이터는 X_train_scaled, y_train을 사용하세요.",
    "context": "신용카드 연체 여부를 예측하기 위해 두 개의 분류 모델을 학습하세요.",
    "solution": "from sklearn.ensemble import RandomForestClassifier\n\nmodel_rf = RandomForestClassifier(\n    n_estimators=100,\n    max_depth=5,\n    random_state=42 )\n\nmodel_rf.fit(X_train_scaled, y_train)\nprint('RandomForestClassifier 학습 완료')",
    "note": "RandomForestClassifier는 여러 개의 결정 트리를 조합하여 예측하는 앙상블 분류 모델입니다.\n단일 결정 트리보다 안정적인 성능을 보이는 경우가 많습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nprint('RandomForestClassifier 학습 완료')",
    "steps": [
     {
      "line": "from sklearn.ensemble import RandomForestClassifier",
      "parts": [
       "from",
       "sklearn.ensemble",
       "import",
       "RandomForestClassifier"
      ],
      "bank": [
       "RandomForestClassifier",
       "import",
       "sklearn.ensemble",
       "from"
      ]
     },
     {
      "line": "model_rf = RandomForestClassifier(",
      "parts": [
       "model_rf",
       "=",
       "RandomForestClassifier("
      ],
      "bank": [
       "RandomForestClassifier(",
       "model_rf",
       "="
      ]
     },
     {
      "line": "    n_estimators=100,",
      "parts": [
       "n_estimators",
       "=",
       "100,"
      ],
      "bank": [
       "100,",
       "=",
       "n_estimators"
      ]
     },
     {
      "line": "    max_depth=5,",
      "parts": [
       "max_depth",
       "=",
       "5,"
      ],
      "bank": [
       "=",
       "5,",
       "max_depth"
      ]
     },
     {
      "line": "    random_state=42 )",
      "parts": [
       "random_state",
       "=",
       "42)"
      ],
      "bank": [
       "=",
       "42)",
       "random_state"
      ]
     },
     {
      "line": "model_rf.fit(X_train_scaled, y_train)",
      "parts": [
       "model_rf",
       ".fit(",
       "X_train_scaled,",
       "y_train)"
      ],
      "bank": [
       "model_rf",
       "y_train)",
       "X_train_scaled,",
       ".fit("
      ]
     },
     {
      "line": "print('RandomForestClassifier 학습 완료')",
      "parts": [
       "print(",
       "'RandomForestClassifier 학습 완료')"
      ],
      "bank": [
       "print(",
       "'RandomForestClassifier 학습 완료')",
       ".sum()"
      ]
     }
    ]
   },
   {
    "id": "10-1",
    "prompt": "모델의 예측 결과를 변수에 저장하세요.\n\n조건은 다음과 같습니다.\n\n- 검증 데이터 X_valid_scaled를 사용하세요.\n- X_valid_scaled의 예측 결과를 각각 y_pred_dt, y_pred_rf에 저장하세요.",
    "context": "앞서 학습한 DecisionTree와 RandomForest 모델의 성능을 비교하세요.",
    "solution": "y_pred_dt = model_dt.predict(X_valid_scaled)\ny_pred_rf = model_rf.predict(X_valid_scaled)\n\nmodels = {\n    'DecisionTree': y_pred_dt,\n    'RandomForest': y_pred_rf }",
    "note": "학습된 두 트리 기반 모델로 검증 데이터에 대한 예측을 수행하고, 결과를 비교하기 위해 딕셔너리로 묶는 단계입니다.\n\n- model_dt.predict(X_valid_scaled): 의사결정나무(Decision Tree) 모델의 검증 데이터 예측값\n- model_rf.predict(X_valid_scaled): 랜덤포레스트(Random Forest) 모델의 검증 데이터 예측값\n- models 딕셔너리: 모델 이름을 키로, 예측 결과를 값으로 저장 → 이후 반복문으로 여러 모델의 성능(accuracy, precision, recall, F1 등)을 한 번에 비교하기 편하게 구성\n\n참고로 트리 기반 모델(Decision Tree, Random Forest)은 일반적으로 스케일링에 영향을 받지 않으므로, X_valid_scaled 대신 원본 X_valid를 사용해도 결과는 동일합니다. 스케일링은 주로 신경망이나 거리 기반 모델(KNN, SVM 등)에 필요합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nmodels = {\n    'DecisionTree': y_pred_dt,\n    'RandomForest': y_pred_rf }",
    "steps": [
     {
      "line": "y_pred_dt = model_dt.predict(X_valid_scaled)",
      "parts": [
       "y_pred_dt",
       "=",
       "model_dt",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       "=",
       ".predict(",
       "y_pred_dt",
       "model_dt",
       "X_valid_scaled)"
      ]
     },
     {
      "line": "y_pred_rf = model_rf.predict(X_valid_scaled)",
      "parts": [
       "y_pred_rf",
       "=",
       "model_rf",
       ".predict(",
       "X_valid_scaled)"
      ],
      "bank": [
       "X_valid_scaled)",
       "model_rf",
       "=",
       ".predict(",
       "y_pred_rf"
      ]
     },
     {
      "line": "models = {",
      "parts": [
       "models",
       "=",
       "{"
      ],
      "bank": [
       "=",
       "{",
       "models"
      ]
     },
     {
      "line": "    'DecisionTree': y_pred_dt,",
      "parts": [
       "'DecisionTree':",
       "y_pred_dt,"
      ],
      "bank": [
       ".mean()",
       "y_pred_dt,",
       "'DecisionTree':"
      ]
     },
     {
      "line": "    'RandomForest': y_pred_rf }",
      "parts": [
       "'RandomForest':",
       "y_pred_rf}"
      ],
      "bank": [
       "y_pred_rf}",
       "'RandomForest':",
       "print("
      ]
     }
    ]
   },
   {
    "id": "10-2",
    "prompt": "두 모델의 Accuracy, Precision, Recall, F1-score를 출력하세요.\n- 관련된 모듈을 임포트하세요.",
    "context": "앞서 학습한 DecisionTree와 RandomForest 모델의 성능을 비교하세요.",
    "solution": "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\n\nfor name, pred in models.items():\n    acc = accuracy_score(y_valid, pred)\n    precision = precision_score(y_valid, pred)\n    recall = recall_score(y_valid, pred)\n    f1 = f1_score(y_valid, pred)\n\n    print(name)\n    print('Accuracy:', round(acc, 4))\n    print('Precision:', round(precision, 4))\n    print('Recall:', round(recall, 4))\n    print('F1-score:', round(f1, 4))\n    print()",
    "note": "models 딕셔너리에 저장된 각 모델(DecisionTree, RandomForest)의 예측 결과에 대해 4가지 평가지표를 계산하고 출력하는 단계입니다. for문으로 models.items()를 순회하며 각 모델 이름(name)과 예측값(pred)을 가져와, y_valid(실제값)와 비교하여 4가지 지표를 계산하고 출력합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nfor name, pred in models.items():\n    # 여기에 답안을 작성하세요.\n\n    print(name)\n    print('Accuracy:', round(acc, 4))\n    print('Precision:', round(precision, 4))\n    print('Recall:', round(recall, 4))\n    print('F1-score:', round(f1, 4))\n    print()",
    "steps": [
     {
      "line": "from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "accuracy_score,",
       "precision_score,",
       "recall_score,",
       "f1_score"
      ],
      "bank": [
       "sklearn.metrics",
       "accuracy_score,",
       "from",
       "f1_score",
       "precision_score,",
       "recall_score,",
       "import"
      ]
     },
     {
      "line": "for name, pred in models.items():",
      "parts": [
       "for",
       "name,",
       "pred",
       "in",
       "models",
       ".items():"
      ],
      "bank": [
       "models",
       "for",
       "pred",
       "name,",
       "in",
       ".items():"
      ]
     },
     {
      "line": "    acc = accuracy_score(y_valid, pred)",
      "parts": [
       "acc",
       "=",
       "accuracy_score(",
       "y_valid,",
       "pred)"
      ],
      "bank": [
       "acc",
       "y_valid,",
       "accuracy_score(",
       "pred)",
       "="
      ]
     },
     {
      "line": "    precision = precision_score(y_valid, pred)",
      "parts": [
       "precision",
       "=",
       "precision_score(",
       "y_valid,",
       "pred)"
      ],
      "bank": [
       "=",
       "precision",
       "pred)",
       "y_valid,",
       "precision_score("
      ]
     },
     {
      "line": "    recall = recall_score(y_valid, pred)",
      "parts": [
       "recall",
       "=",
       "recall_score(",
       "y_valid,",
       "pred)"
      ],
      "bank": [
       "recall_score(",
       "pred)",
       "y_valid,",
       "recall",
       "="
      ]
     },
     {
      "line": "    f1 = f1_score(y_valid, pred)",
      "parts": [
       "f1",
       "=",
       "f1_score(",
       "y_valid,",
       "pred)"
      ],
      "bank": [
       "=",
       "y_valid,",
       "pred)",
       "f1_score(",
       "f1"
      ]
     },
     {
      "line": "    print(name)",
      "parts": [
       "print(",
       "name)"
      ],
      "bank": [
       "name)",
       "print(",
       ".mean()"
      ]
     },
     {
      "line": "    print('Accuracy:', round(acc, 4))",
      "parts": [
       "print(",
       "'Accuracy:',",
       "round(",
       "acc,",
       "4))"
      ],
      "bank": [
       "'Accuracy:',",
       "round(",
       "acc,",
       "4))",
       "print("
      ]
     },
     {
      "line": "    print('Precision:', round(precision, 4))",
      "parts": [
       "print(",
       "'Precision:',",
       "round(",
       "precision,",
       "4))"
      ],
      "bank": [
       "precision,",
       "4))",
       "print(",
       "round(",
       "'Precision:',"
      ]
     },
     {
      "line": "    print('Recall:', round(recall, 4))",
      "parts": [
       "print(",
       "'Recall:',",
       "round(",
       "recall,",
       "4))"
      ],
      "bank": [
       "round(",
       "'Recall:',",
       "recall,",
       "print(",
       "4))"
      ]
     },
     {
      "line": "    print('F1-score:', round(f1, 4))",
      "parts": [
       "print(",
       "'F1-score:',",
       "round(",
       "f1,",
       "4))"
      ],
      "bank": [
       "round(",
       "4))",
       "'F1-score:',",
       "print(",
       "f1,"
      ]
     },
     {
      "line": "    print()",
      "parts": [
       "print",
       "()"
      ],
      "bank": [
       "print",
       ".sum()",
       "()"
      ]
     }
    ]
   },
   {
    "id": "10-3",
    "prompt": "연체 고객 탐지를 더 중시한다면 어떤 알고리즘이 더 적절한가요?",
    "context": "앞서 학습한 DecisionTree와 RandomForest 모델의 성능을 비교하세요.",
    "choices": [
     "DecisionTree",
     "RandomForest",
     "두 모델 모두 동일"
    ],
    "correct": 0,
    "note": "Accuracy 기준으로는 RandomForest가 0.8056으로 DecisionTree보다 높습니다.\n하지만 연체 고객을 놓치지 않는 것이 중요한 신용 리스크 문제에서는 Recall도 중요합니다.\nDecisionTree의 Recall은 0.5849이고, RandomForest의 Recall은 0.5094입니다.\n따라서 연체 고객 탐지를 더 중시한다면 DecisionTree가 더 적절할 수 있습니다.",
    "output": "DecisionTree\nAccuracy: 0.7833\nPrecision: 0.6458\nRecall: 0.5849\nF1-score: 0.6139\n\nRandomForest\nAccuracy: 0.8056\nPrecision: 0.75\nRecall: 0.5094\nF1-score: 0.6067"
   },
   {
    "id": "11-1",
    "prompt": "특성 중요도 상위 6개를 DataFrame으로 정리하세요.\n\n조건은 다음과 같습니다.\n\n- 변수명은 X의 컬럼명을 사용하세요.\n- 중요도는 model_rf.feature_importances_를 사용하세요.\n- 중요도 기준으로 내림차순 정렬하세요.\n- 상위 6개 변수만 출력하세요.",
    "context": "RandomForest 모델이 연체 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "fi = pd.DataFrame({\n    'feature': X.columns,\n    'importance': model_rf.feature_importances_ })\n\nfi_top6 = fi.sort_values('importance', ascending=False).head(6)\nfi_top6",
    "note": "RandomForest의 feature_importances_는 모델 예측에 각 변수가 얼마나 기여했는지를 나타냅니다.\n이 모델에서는 utilization_pct, num_late_3m, balance_man 등이 연체 예측에 상대적으로 중요한 변수로 나타납니다.\n이는 신용 한도 사용률과 최근 연체 횟수가 연체 예측에 중요한 단서가 될 수 있음을 보여줍니다.\n\n단, 특성 중요도는 모델 내부 기준의 중요도이며 인과관계를 의미하지는 않습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nfi_top6",
    "steps": [
     {
      "line": "fi = pd.DataFrame({",
      "parts": [
       "fi",
       "=",
       "pd",
       ".DataFrame(",
       "{"
      ],
      "bank": [
       "pd",
       "{",
       "fi",
       ".DataFrame(",
       "="
      ]
     },
     {
      "line": "    'feature': X.columns,",
      "parts": [
       "'feature':",
       "X",
       ".columns,"
      ],
      "bank": [
       ".columns,",
       "X",
       "'feature':"
      ]
     },
     {
      "line": "    'importance': model_rf.feature_importances_ })",
      "parts": [
       "'importance':",
       "model_rf",
       ".feature_importances_})"
      ],
      "bank": [
       "model_rf",
       "'importance':",
       ".feature_importances_})"
      ]
     },
     {
      "line": "fi_top6 = fi.sort_values('importance', ascending=False).head(6)",
      "parts": [
       "fi_top6",
       "=",
       "fi",
       ".sort_values(",
       "'importance',",
       "ascending=False)",
       ".head(",
       "6)"
      ],
      "bank": [
       "fi",
       "6)",
       ".sort_values(",
       "'importance',",
       "ascending=False)",
       "=",
       ".head(",
       "fi_top6"
      ]
     },
     {
      "line": "fi_top6",
      "parts": [
       "fi_top6"
      ],
      "bank": [
       "X",
       "fi_top6"
      ]
     }
    ]
   },
   {
    "id": "11-2",
    "prompt": "특성 중요도 상위 6개를 수평 막대그래프로 시각화하세요.",
    "context": "RandomForest 모델이 연체 예측에 중요하게 사용한 변수를 확인하려 합니다.",
    "solution": "sns.barplot(data=fi_top6, x='importance', y='feature')\nplt.title('RandomForest 특성 중요도 Top 6')\nplt.show()",
    "note": "수평 막대그래프를 사용하면 어떤 변수가 모델 예측에 상대적으로 큰 영향을 주었는지 쉽게 비교할 수 있습니다.\n기존처럼 feature_importances_와 sort_values() 빈칸만 맞히게 하기보다, 상위 변수를 해석하게 하는 것이 더 좋습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nplt.title('RandomForest 특성 중요도 Top 6')\nplt.show()",
    "steps": [
     {
      "line": "sns.barplot(data=fi_top6, x='importance', y='feature')",
      "parts": [
       "sns",
       ".barplot(",
       "data=fi_top6,",
       "x='importance',",
       "y='feature')"
      ],
      "bank": [
       ".barplot(",
       "sns",
       "data=fi_top6,",
       "y='feature')",
       "x='importance',"
      ]
     },
     {
      "line": "plt.title('RandomForest 특성 중요도 Top 6')",
      "parts": [
       "plt",
       ".title(",
       "'RandomForest 특성 중요도 Top 6')"
      ],
      "bank": [
       ".title(",
       "'RandomForest 특성 중요도 Top 6')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       "print(",
       "plt"
      ]
     }
    ]
   },
   {
    "id": "12-1",
    "prompt": "RandomForest 모델의 혼동 행렬을 계산하세요.\n\n조건은 다음과 같습니다.\n\n- confusion_matrix를 사용하세요.\n- 실제값은 y_valid, 예측값은 y_pred_rf를 사용하세요.\n- 결과를 DataFrame으로 변환하세요.\n- 행은 실제값, 열은 예측값을 의미하도록 인덱스와 컬럼명을 지정하세요.\n    - 인덱스: 실제 정상(0), 실제 연체(1)\n    - 컬럼명: 예측 정상(0), 예측 연체(1)",
    "context": "RandomForest 모델의 예측 결과를 혼동 행렬로 확인하고, 연체 고객 예측 성능을 해석하세요.",
    "solution": "from sklearn.metrics import confusion_matrix\n\ncm = confusion_matrix(y_valid, y_pred_rf)\n\ncm_df = pd.DataFrame(\n    cm,\n    index=['실제 정상(0)', '실제 연체(1)'],\n    columns=['예측 정상(0)', '예측 연체(1)'] )\n\ncm_df",
    "note": "RandomForest 모델은 실제 정상 고객 127명 중 118명을 정상으로 맞혔고, 9명을 연체로 잘못 예측했습니다.\n실제 연체 고객 53명 중 27명은 연체로 맞혔지만, 26명은 정상으로 잘못 예측했습니다.\n\n신용 리스크 문제에서는 실제 연체 고객을 정상으로 잘못 예측하는 FN(False Negative)이 중요합니다.\n이 모델은 실제 연체 고객 53명 중 26명을 놓쳤기 때문에, 연체 탐지 목적에서는 Recall 개선이 필요합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\ncm_df",
    "steps": [
     {
      "line": "from sklearn.metrics import confusion_matrix",
      "parts": [
       "from",
       "sklearn.metrics",
       "import",
       "confusion_matrix"
      ],
      "bank": [
       "from",
       "sklearn.metrics",
       "confusion_matrix",
       "import"
      ]
     },
     {
      "line": "cm = confusion_matrix(y_valid, y_pred_rf)",
      "parts": [
       "cm",
       "=",
       "confusion_matrix(",
       "y_valid,",
       "y_pred_rf)"
      ],
      "bank": [
       "y_pred_rf)",
       "y_valid,",
       "=",
       "confusion_matrix(",
       "cm"
      ]
     },
     {
      "line": "cm_df = pd.DataFrame(",
      "parts": [
       "cm_df",
       "=",
       "pd",
       ".DataFrame("
      ],
      "bank": [
       "=",
       "cm_df",
       "pd",
       ".DataFrame("
      ]
     },
     {
      "line": "    cm,",
      "parts": [
       "cm",
       ","
      ],
      "bank": [
       ".sum()",
       "cm",
       ","
      ]
     },
     {
      "line": "    index=['실제 정상(0)', '실제 연체(1)'],",
      "parts": [
       "index",
       "=[",
       "'실제 정상(0)',",
       "'실제 연체(1)'],"
      ],
      "bank": [
       "index",
       "=[",
       "'실제 연체(1)'],",
       "'실제 정상(0)',"
      ]
     },
     {
      "line": "    columns=['예측 정상(0)', '예측 연체(1)'] )",
      "parts": [
       "columns",
       "=[",
       "'예측 정상(0)',",
       "'예측 연체(1)'])"
      ],
      "bank": [
       "'예측 연체(1)'])",
       "=[",
       "columns",
       "'예측 정상(0)',"
      ]
     },
     {
      "line": "cm_df",
      "parts": [
       "cm_df"
      ],
      "bank": [
       "cm_df",
       "y"
      ]
     }
    ]
   },
   {
    "id": "12-2",
    "prompt": "RandomForest 혼동 행렬을 Heatmap으로 시각화하세요.",
    "context": "RandomForest 모델의 예측 결과를 혼동 행렬로 확인하고, 연체 고객 예측 성능을 해석하세요.",
    "solution": "sns.heatmap( cm_df, annot=True, fmt='d', cmap='Blues' )\nplt.xlabel('예측')\nplt.ylabel('실제')\nplt.title('RandomForest 혼동 행렬')\nplt.show()",
    "note": "혼동 행렬을 Heatmap으로 시각화하면 모델이 어떤 클래스를 잘 맞히고, 어떤 클래스를 자주 틀리는지 쉽게 확인할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nplt.xlabel('예측')\nplt.ylabel('실제')\nplt.title('RandomForest 혼동 행렬')\nplt.show()",
    "steps": [
     {
      "line": "sns.heatmap( cm_df, annot=True, fmt='d', cmap='Blues' )",
      "parts": [
       "sns",
       ".heatmap(",
       "cm_df,",
       "annot=True,",
       "fmt='d',",
       "cmap='Blues')"
      ],
      "bank": [
       ".heatmap(",
       "cm_df,",
       "sns",
       "annot=True,",
       "fmt='d',",
       "cmap='Blues')"
      ]
     },
     {
      "line": "plt.xlabel('예측')",
      "parts": [
       "plt",
       ".xlabel(",
       "'예측')"
      ],
      "bank": [
       "'예측')",
       ".xlabel(",
       "plt"
      ]
     },
     {
      "line": "plt.ylabel('실제')",
      "parts": [
       "plt",
       ".ylabel(",
       "'실제')"
      ],
      "bank": [
       "plt",
       "'실제')",
       ".ylabel("
      ]
     },
     {
      "line": "plt.title('RandomForest 혼동 행렬')",
      "parts": [
       "plt",
       ".title(",
       "'RandomForest 혼동 행렬')"
      ],
      "bank": [
       ".title(",
       "'RandomForest 혼동 행렬')",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       ".count()",
       "plt"
      ]
     }
    ]
   },
   {
    "id": "13",
    "prompt": "TensorFlow Keras를 사용하여 신용카드 연체 여부를 예측하는 딥러닝 이진 분류 모델을 구성하세요.\n\n조건은 다음과 같습니다.\n\n- Sequential 모델을 사용하세요.\n- 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.\n- Dropout(0.3)을 추가하세요.\n- 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.\n- 출력층은 Dense(1, activation='sigmoid')로 구성하세요.\n- 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.\n- EarlyStopping을 사용하세요.\n- monitor='val_loss', patience=14, restore_best_weights=True로 설정하세요.\n- 손실 함수는 binary_crossentropy를 사용하세요.\n- 옵티마이저는 adam을 사용하세요.\n- 평가지표는 accuracy를 사용하세요.",
    "context": "",
    "solution": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\nfrom tensorflow.keras.callbacks import EarlyStopping\n\ntf.random.set_seed(42)\n\nmodel = Sequential([\n    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),\n    Dropout(0.3),\n    Dense(32, activation='relu'),\n    Dense(1, activation='sigmoid') ])\n\nestop = EarlyStopping(\n    monitor='val_loss',\n    patience=14,\n    restore_best_weights=True )\n\nmodel.compile(\n    optimizer='adam',\n    loss='binary_crossentropy',\n    metrics=['accuracy'] )\n\nhistory = model.fit(\n    X_train_scaled,\n    y_train,\n    epochs=50,\n    batch_size=32,\n    validation_data=(X_valid_scaled, y_valid),\n    callbacks=[estop],\n    verbose=0 )\n\nprint('딥러닝 모델 학습 완료')",
    "note": "이 문제는 정상 고객과 연체 고객을 구분하는 이진 분류 문제입니다.\n따라서 출력층은 1개의 노드를 사용하고, 활성화 함수는 0과 1 사이의 확률을 출력하는 sigmoid를 사용합니다.\n손실 함수는 이진 분류에 적합한 binary_crossentropy를 사용합니다.\nEarlyStopping은 검증 손실이 더 이상 개선되지 않을 때 학습을 조기에 중단하여 과적합을 줄이는 데 도움을 줍니다.",
    "scaffold": "import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import Dense, Dropout\nfrom tensorflow.keras.callbacks import EarlyStopping\n\n# 여기에 답안을 작성하세요.\n\nhistory = model.fit(\n    X_train_scaled,\n    y_train,\n    epochs=50,\n    batch_size=32,\n    validation_data=(X_valid_scaled, y_valid),\n    callbacks=[estop],\n    verbose=0 )\n\nprint('딥러닝 모델 학습 완료')",
    "steps": [
     {
      "line": "import tensorflow as tf",
      "parts": [
       "import",
       "tensorflow",
       "as",
       "tf"
      ],
      "bank": [
       "tensorflow",
       "as",
       "tf",
       "import"
      ]
     },
     {
      "line": "from tensorflow.keras.models import Sequential",
      "parts": [
       "from",
       "tensorflow.keras.models",
       "import",
       "Sequential"
      ],
      "bank": [
       "Sequential",
       "from",
       "tensorflow.keras.models",
       "import"
      ]
     },
     {
      "line": "from tensorflow.keras.layers import Dense, Dropout",
      "parts": [
       "from",
       "tensorflow.keras.layers",
       "import",
       "Dense,",
       "Dropout"
      ],
      "bank": [
       "from",
       "Dense,",
       "tensorflow.keras.layers",
       "import",
       "Dropout"
      ]
     },
     {
      "line": "from tensorflow.keras.callbacks import EarlyStopping",
      "parts": [
       "from",
       "tensorflow.keras.callbacks",
       "import",
       "EarlyStopping"
      ],
      "bank": [
       "tensorflow.keras.callbacks",
       "from",
       "import",
       "EarlyStopping"
      ]
     },
     {
      "line": "tf.random.set_seed(42)",
      "parts": [
       "tf",
       ".random",
       ".set_seed(",
       "42)"
      ],
      "bank": [
       ".set_seed(",
       "42)",
       ".random",
       "tf"
      ]
     },
     {
      "line": "model = Sequential([",
      "parts": [
       "model",
       "=",
       "Sequential(["
      ],
      "bank": [
       "Sequential([",
       "model",
       "="
      ]
     },
     {
      "line": "    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),",
      "parts": [
       "Dense(",
       "64,",
       "activation='relu',",
       "input_shape",
       "=(",
       "X_train_scaled",
       ".shape[",
       "1],)),"
      ],
      "bank": [
       "1],)),",
       "64,",
       "X_train_scaled",
       "activation='relu',",
       "input_shape",
       "Dense(",
       ".shape[",
       "=("
      ]
     },
     {
      "line": "    Dropout(0.3),",
      "parts": [
       "Dropout(",
       "0.3),"
      ],
      "bank": [
       "Dropout(",
       "print(",
       "0.3),"
      ]
     },
     {
      "line": "    Dense(32, activation='relu'),",
      "parts": [
       "Dense(",
       "32,",
       "activation",
       "=",
       "'relu'),"
      ],
      "bank": [
       "=",
       "32,",
       "activation",
       "'relu'),",
       "Dense("
      ]
     },
     {
      "line": "    Dense(1, activation='sigmoid') ])",
      "parts": [
       "Dense(",
       "1,",
       "activation",
       "=",
       "'sigmoid')])"
      ],
      "bank": [
       "=",
       "1,",
       "activation",
       "'sigmoid')])",
       "Dense("
      ]
     },
     {
      "line": "estop = EarlyStopping(",
      "parts": [
       "estop",
       "=",
       "EarlyStopping("
      ],
      "bank": [
       "=",
       "EarlyStopping(",
       "estop"
      ]
     },
     {
      "line": "    monitor='val_loss',",
      "parts": [
       "monitor",
       "=",
       "'val_loss',"
      ],
      "bank": [
       "=",
       "monitor",
       "'val_loss',"
      ]
     },
     {
      "line": "    patience=14,",
      "parts": [
       "patience",
       "=",
       "14,"
      ],
      "bank": [
       "=",
       "14,",
       "patience"
      ]
     },
     {
      "line": "    restore_best_weights=True )",
      "parts": [
       "restore_best_weights",
       "=",
       "True)"
      ],
      "bank": [
       "True)",
       "=",
       "restore_best_weights"
      ]
     },
     {
      "line": "model.compile(",
      "parts": [
       "model",
       ".compile("
      ],
      "bank": [
       ".count()",
       ".compile(",
       "model"
      ]
     },
     {
      "line": "    optimizer='adam',",
      "parts": [
       "optimizer",
       "=",
       "'adam',"
      ],
      "bank": [
       "'adam',",
       "=",
       "optimizer"
      ]
     },
     {
      "line": "    loss='binary_crossentropy',",
      "parts": [
       "loss",
       "=",
       "'binary_crossentropy',"
      ],
      "bank": [
       "=",
       "loss",
       "'binary_crossentropy',"
      ]
     },
     {
      "line": "    metrics=['accuracy'] )",
      "parts": [
       "metrics",
       "=[",
       "'accuracy'])"
      ],
      "bank": [
       "metrics",
       "'accuracy'])",
       "=["
      ]
     },
     {
      "line": "history = model.fit(",
      "parts": [
       "history",
       "=",
       "model",
       ".fit("
      ],
      "bank": [
       ".fit(",
       "=",
       "history",
       "model"
      ]
     },
     {
      "line": "    X_train_scaled,",
      "parts": [
       "X_train_scaled",
       ","
      ],
      "bank": [
       ",",
       ".count()",
       "X_train_scaled"
      ]
     },
     {
      "line": "    y_train,",
      "parts": [
       "y_train",
       ","
      ],
      "bank": [
       ",",
       "y_train",
       ".count()"
      ]
     },
     {
      "line": "    epochs=50,",
      "parts": [
       "epochs",
       "=",
       "50,"
      ],
      "bank": [
       "50,",
       "epochs",
       "="
      ]
     },
     {
      "line": "    batch_size=32,",
      "parts": [
       "batch_size",
       "=",
       "32,"
      ],
      "bank": [
       "32,",
       "batch_size",
       "="
      ]
     },
     {
      "line": "    validation_data=(X_valid_scaled, y_valid),",
      "parts": [
       "validation_data",
       "=(",
       "X_valid_scaled,",
       "y_valid),"
      ],
      "bank": [
       "y_valid),",
       "X_valid_scaled,",
       "validation_data",
       "=("
      ]
     },
     {
      "line": "    callbacks=[estop],",
      "parts": [
       "callbacks",
       "=[",
       "estop],"
      ],
      "bank": [
       "=[",
       "estop],",
       "callbacks"
      ]
     },
     {
      "line": "    verbose=0 )",
      "parts": [
       "verbose",
       "=",
       "0)"
      ],
      "bank": [
       "=",
       "verbose",
       "0)"
      ]
     },
     {
      "line": "print('딥러닝 모델 학습 완료')",
      "parts": [
       "print(",
       "'딥러닝 모델 학습 완료')"
      ],
      "bank": [
       "print(",
       ".sum()",
       "'딥러닝 모델 학습 완료')"
      ]
     }
    ]
   },
   {
    "id": "14-1",
    "prompt": "학습 Accuracy와 검증 Accuracy를 하나의 그래프로 시각화하세요.\n\n조건은 다음과 같습니다.\n\n- history.history['accuracy']를 사용하세요.\n- history.history['val_accuracy']를 사용하세요.\n- 범례는 각각 'train accuracy', 'validation accuracy'로 표시하세요.\n- 그래프 제목은 'Model Accuracy'로 설정하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "plt.plot(history.history['accuracy'], label='train accuracy')\nplt.plot(history.history['val_accuracy'], label='validation accuracy')\nplt.title('Model Accuracy')\nplt.xlabel('Epoch')\nplt.ylabel('Accuracy')\nplt.legend()\nplt.show()",
    "note": "학습 정확도와 검증 정확도를 함께 시각화하면 모델이 학습 데이터에만 과도하게 맞춰지고 있는지 확인할 수 있습니다.\n학습 정확도는 계속 상승하지만 검증 정확도가 정체되거나 하락한다면 과적합 가능성을 의심할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\nplt.legend()\nplt.show()",
    "steps": [
     {
      "line": "plt.plot(history.history['accuracy'], label='train accuracy')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'accuracy'],",
       "label='train accuracy')"
      ],
      "bank": [
       "history",
       "plt",
       "'accuracy'],",
       ".plot(",
       "label='train accuracy')",
       ".history["
      ]
     },
     {
      "line": "plt.plot(history.history['val_accuracy'], label='validation accuracy')",
      "parts": [
       "plt",
       ".plot(",
       "history",
       ".history[",
       "'val_accuracy'],",
       "label='validation accuracy')"
      ],
      "bank": [
       ".history[",
       "history",
       ".plot(",
       "plt",
       "'val_accuracy'],",
       "label='validation accuracy')"
      ]
     },
     {
      "line": "plt.title('Model Accuracy')",
      "parts": [
       "plt",
       ".title(",
       "'Model Accuracy')"
      ],
      "bank": [
       ".title(",
       "'Model Accuracy')",
       "plt"
      ]
     },
     {
      "line": "plt.xlabel('Epoch')",
      "parts": [
       "plt",
       ".xlabel(",
       "'Epoch')"
      ],
      "bank": [
       "'Epoch')",
       "plt",
       ".xlabel("
      ]
     },
     {
      "line": "plt.ylabel('Accuracy')",
      "parts": [
       "plt",
       ".ylabel(",
       "'Accuracy')"
      ],
      "bank": [
       ".ylabel(",
       "'Accuracy')",
       "plt"
      ]
     },
     {
      "line": "plt.legend()",
      "parts": [
       "plt",
       ".legend()"
      ],
      "bank": [
       ".count()",
       ".legend()",
       "plt"
      ]
     },
     {
      "line": "plt.show()",
      "parts": [
       "plt",
       ".show()"
      ],
      "bank": [
       ".show()",
       ".count()",
       "plt"
      ]
     }
    ]
   },
   {
    "id": "14-2",
    "prompt": "최고 검증 Accuracy와 해당 epoch를 출력하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "val_acc_list = history.history['val_accuracy']\n\nbest_val_acc = max(val_acc_list)\nbest_epoch = val_acc_list.index(best_val_acc) + 1\n\nprint('최고 검증 Accuracy:', round(best_val_acc, 4))\nprint('최고 검증 Accuracy epoch:', best_epoch)",
    "note": "history.history에는 epoch별 학습 결과가 딕셔너리 형태로 저장됩니다.\nval_accuracy는 검증 데이터에 대한 정확도입니다.\n최고 검증 정확도가 나타난 epoch를 확인하면 모델이 어느 시점에서 가장 좋은 일반화 성능을 보였는지 확인할 수 있습니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('최고 검증 Accuracy:', round(best_val_acc, 4))\nprint('최고 검증 Accuracy epoch:', best_epoch)",
    "steps": [
     {
      "line": "val_acc_list = history.history['val_accuracy']",
      "parts": [
       "val_acc_list",
       "=",
       "history",
       ".history[",
       "'val_accuracy']"
      ],
      "bank": [
       "val_acc_list",
       "=",
       "history",
       "'val_accuracy']",
       ".history["
      ]
     },
     {
      "line": "best_val_acc = max(val_acc_list)",
      "parts": [
       "best_val_acc",
       "=",
       "max(",
       "val_acc_list)"
      ],
      "bank": [
       "=",
       "best_val_acc",
       "val_acc_list)",
       "max("
      ]
     },
     {
      "line": "best_epoch = val_acc_list.index(best_val_acc) + 1",
      "parts": [
       "best_epoch",
       "=",
       "val_acc_list",
       ".index(",
       "best_val_acc)",
       "+",
       "1"
      ],
      "bank": [
       "best_epoch",
       "1",
       "+",
       ".index(",
       "best_val_acc)",
       "=",
       "val_acc_list"
      ]
     },
     {
      "line": "print('최고 검증 Accuracy:', round(best_val_acc, 4))",
      "parts": [
       "print(",
       "'최고 검증 Accuracy:',",
       "round(",
       "best_val_acc,",
       "4))"
      ],
      "bank": [
       "best_val_acc,",
       "'최고 검증 Accuracy:',",
       "print(",
       "round(",
       "4))"
      ]
     },
     {
      "line": "print('최고 검증 Accuracy epoch:', best_epoch)",
      "parts": [
       "print(",
       "'최고 검증 Accuracy epoch:',",
       "best_epoch)"
      ],
      "bank": [
       "best_epoch)",
       "'최고 검증 Accuracy epoch:',",
       "print("
      ]
     }
    ]
   },
   {
    "id": "14-3",
    "prompt": "딥러닝 모델의 검증 성능을 평가하세요.",
    "context": "딥러닝 모델의 학습 과정과 검증 성능을 확인하려 합니다.",
    "solution": "dl_loss, dl_acc = model.evaluate(X_valid_scaled, y_valid, verbose=0)\n\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 Accuracy:', round(dl_acc, 4))",
    "note": "model.evaluate()는 학습이 끝난 모델을 검증 데이터로 평가합니다.\n다만 연체 예측 문제에서는 Accuracy만으로 모델을 평가하기에는 부족할 수 있습니다.\n정상 고객보다 연체 고객을 놓치지 않는 것이 중요하다면 Recall, F1-score 같은 분류 지표도 함께 확인해야 합니다.",
    "scaffold": "# 여기에 답안을 작성하세요.\n\nprint('검증 Loss:', round(dl_loss, 4))\nprint('검증 Accuracy:', round(dl_acc, 4))",
    "steps": [
     {
      "line": "dl_loss, dl_acc = model.evaluate(X_valid_scaled, y_valid, verbose=0)",
      "parts": [
       "dl_loss,",
       "dl_acc=model",
       ".evaluate(",
       "X_valid_scaled,",
       "y_valid,",
       "verbose=0)"
      ],
      "bank": [
       "y_valid,",
       "verbose=0)",
       ".evaluate(",
       "dl_loss,",
       "X_valid_scaled,",
       "dl_acc=model"
      ]
     },
     {
      "line": "print('검증 Loss:', round(dl_loss, 4))",
      "parts": [
       "print(",
       "'검증 Loss:',",
       "round(",
       "dl_loss,",
       "4))"
      ],
      "bank": [
       "round(",
       "dl_loss,",
       "print(",
       "4))",
       "'검증 Loss:',"
      ]
     },
     {
      "line": "print('검증 Accuracy:', round(dl_acc, 4))",
      "parts": [
       "print(",
       "'검증 Accuracy:',",
       "round(",
       "dl_acc,",
       "4))"
      ],
      "bank": [
       "'검증 Accuracy:',",
       "4))",
       "print(",
       "dl_acc,",
       "round("
      ]
     }
    ]
   }
  ]
 }
]