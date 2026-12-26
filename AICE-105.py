## 1회 1번
# 펭귄 체중 예측을 위한 데이터 분석과 회귀 모델링에 필요한 라이브러리를 불러오세요.
# 
# 조건은 다음과 같습니다.
# - pandas는 pd로 불러오세요.
# - numpy는 np로 불러오세요.
# - matplotlib.pyplot은 plt로 불러오세요.
# - seaborn은 sns로 불러오세요.
# - LinearRegression과 RandomForestRegressor를 불러오세요.
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

## 1회 2번
# penguin.csv 파일을 불러와 penguin_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.
# 
# 조건은 다음과 같습니다.
# 
# - pd.read_csv()를 사용하세요.
# - 데이터프레임 변수명은 penguin_df로 지정하세요.
# - 데이터의 크기를 출력하세요.
# - 앞 5개 행을 출력하세요.
penguin_df = pd.read_csv('penguin.csv')
print('데이터 크기:', penguin_df.shape)
penguin_df.head()

## 1회 3-1번
# 데이터 프레임의 기본 정보를 출력하세요.
penguin_df.info()

## 1회 3-2번
# isnull()과 sum()을 이용해 컬럼별 결측치 개수를 확인하세요.
missing_count = penguin_df.isnull().sum()
print(missing_count)

## 1회 3-3번
# 결측치가 존재하는 컬럼은 무엇인가요?
# sex

## 1회 4-1번
# species별 body_mass_g 평균을 막대그래프로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# - sns.barplot()을 사용하세요.
# - x축은 species, y축은 body_mass_g로 설정하세요.
# - 그래프 제목은 'Species별 평균 체중'으로 설정하세요.
sns.barplot(data=penguin_df, x='species', y='body_mass_g')
plt.title('Species별 평균 체중')
plt.show()

## 1회 4-2번
# species별 평균 체중을 계산하세요.
species_mean = penguin_df.groupby('species')['body_mass_g'].mean()
print(species_mean)

## 1회 4-3번
# 평균 체중이 가장 높은 종은 무엇인가요?
# Gentoo

## 1회 5-1번
# 두 변수의 관계를 jointplot으로 시각화하세요.
# - x축: flipper_length_mm, y축: body_mass_g
# - kind='reg' 옵션을 사용하여 회귀선을 함께 표시하세요.
sns.jointplot( data=penguin_df,
               x='flipper_length_mm',
               y='body_mass_g',
               kind='reg' )
plt.show()

## 1회 5-2번
# flipper_length_mm와 body_mass_g의 상관계수를 계산하세요.
corr_value = penguin_df[['flipper_length_mm', 'body_mass_g']].corr()
print(corr_value)

## 1회 6번
# sex 컬럼의 결측치를 최빈값으로 처리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sex 컬럼의 최빈값을 확인하세요.
# - sex 컬럼의 결측치를 최빈값으로 대체하세요.
# - 결측치 처리 후 전체 결측치 개수를 출력하세요.
# - 다음 코드를 사용하세요
print('처리 전 결측치:', penguin_df['sex'].isnull().sum())

sex_mode = penguin_df['sex'].mode()[0]
print('최빈값:', sex_mode)

penguin_df['sex'] = penguin_df['sex'].fillna(sex_mode)
print('처리 후 전체 결측치 수:', penguin_df.isnull().sum().sum())

## 1회 7번
# species, island, sex 컬럼을 원-핫 인코딩하세요.
# 
# 조건은 다음과 같습니다.
# - pd.get_dummies()를 사용하세요.
# - 결과는 penguin_encoded 변수에 저장하세요.
# - 다중공선성 방지를 위해 drop_first=True를 설정하세요.
# - 인코딩 후 데이터의 컬럼 수를 출력하세요.
# - 인코딩 후 데이터프레임의 상위 5개만 출력하세요.
penguin_encoded = pd.get_dummies(penguin_df,
                                 columns=['species', 'island', 'sex'],
                                 drop_first=True )
print('인코딩 후 컬럼 수:', penguin_encoded.shape[1])
penguin_encoded.head()

## 1회 8-1번
# scikit-learn의 train_test_split를 import 하세요.
from sklearn.model_selection import train_test_split

## 1회 8-2번
# X와 y의 값을 저장하세요. body_mass_g를 y로(df.drop 사용), 나머지 컬럼을 X로 할당하세요.
X = penguin_encoded.drop('body_mass_g', axis=1)
y = penguin_encoded['body_mass_g']

## 1회 8-3번
# 훈련 데이터와 검증 데이터를 분리하세요.
# - 검증 데이터 비율은 20%로 설정하세요.
# - random_state=42
# - 훈련 데이터와 검증 데이터의 크기를 출력하세요.
X_train, X_valid, y_train, y_valid = train_test_split(X, y, test_size=0.2, random_state=42)
print(f'학습 세트: {X_train.shape}, 검증 세트: {X_valid.shape}')

## 1회 9-1번
# StandardScaler를 생성하세요.
from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()

## 1회 9-2번
# 훈련 데이터에는 fit_transform(), 검증 데이터에는 transform()을 적용하세요.
X_train_scaled = scaler.fit_transform(X_train)
X_valid_scaled = scaler.transform(X_valid)

## 1회 9-3번
# 스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.
print(round(np.max(X_valid_scaled)))

## 1회 10-1번
# LinearRegression 모델을 학습하세요.
# 조건은 다음과 같습니다.
# - 모델은 model_lr 변수에 저장하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
model_lr = LinearRegression()
model_lr.fit(X_train_scaled, y_train)
print('LinearRegression 학습 완료')

## 1회 10-2번
# RandomForestRegressor 모델을 학습하세요.
# 조건은 다음과 같습니다.
# 
# - 모델은 model_rf 변수에 저장하세요.
# - max_depth=5를 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
model_rf = RandomForestRegressor(max_depth=5, random_state=42)
model_rf.fit(X_train_scaled, y_train)
print('RandomForestRegressor 학습 완료')

## 1회 11-1번
# 다음 가이드에 따라 특성 중요도를 파악하는데 에러가 나고 있습니다. 코드의 오류를 정정하세요.
# 
# 1.  특성 중요도 점수와 변수 이름을 매핑하여 DataFrame 을 만드세요.
# 2.  중요도 점수를 기준으로 내림차순 정렬하고 상위 5개만 선정하세요.
# 3. 중요도 점수를 수평 막대 그래프( barplot )로 시각화하세요.
fi = pd.DataFrame({'feature': X.columns, 'importance': model_rf.feature_importances_})
fi = fi.sort_values('importance', ascending=False)[:5]
sns.barplot(x='importance', y='feature', data=fi)
plt.title('특성 중요도 Top 5')
plt.show( )

## 1회 11-2번
# 출력된 그래프에서 가장 높은 중요도를 보이는 변수명을 작성하세요.
# species_Gentoo

## 1회 12-1번
# 두 모델의 MAE와 R² Score를 계산하세요.
# 조건은 다음과 같습니다.
# 
# - mean_absolute_error와 r2_score를 사용하세요.
# - 검증 데이터 X_valid_scaled, y_valid를 사용하세요.
# - 각 모델의 MAE와 R² Score를 출력하세요.
from sklearn.metrics import mean_absolute_error, r2_score

y_pred_lr = model_lr.predict(X_valid_scaled)
y_pred_rf = model_rf.predict(X_valid_scaled)

lr_mae = mean_absolute_error(y_valid, y_pred_lr)
lr_r2 = r2_score(y_valid, y_pred_lr)

rf_mae = mean_absolute_error(y_valid, y_pred_rf)
rf_r2 = r2_score(y_valid, y_pred_rf)

print(f'LinearRegression MAE: {lr_mae:.2f}')
print(f'LinearRegression R² : {lr_r2:.4f}')

print(f'RandomForest MAE: {rf_mae:.2f}')
print(f'RandomForest R² : {rf_r2:.4f}')

## 1회 12-2번
# 회귀 평가 지표 중 값이 1에 가까울수록 좋은 지표를 고르세요.
# R² Score

## 1회 13-1번
# Sequential 모델을 사용하세요.
# 
# 조건은 다음과 같습니다.
# - 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.
# - 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.
# - 출력층은 Dense(1, activation='linear')로 구성하세요.
# - 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense

model = Sequential([
    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),
    Dense(32, activation='relu'),
    Dense(1, activation='linear') ])

## 1회 13-2번
# EarlyStopping을 사용하세요.
# - monitor='val_loss', patience=10, restore_best_weights=True로 설정하세요.
# - estop 변수에 저장하세요.
from tensorflow.keras.callbacks import EarlyStopping

estop = EarlyStopping(
    monitor='val_loss',
    patience=10,
    restore_best_weights=True )

## 1회 13-3번
# 모델 컴파일 단계에서 최적화 방법, 손실 함수, 평가 지표를 설정하세요.
# - 최적화 알고리즘은 Adam, 손실 함수는 mse, 평가지표는 mae를 사용하세요.
model.compile(
    optimizer='adam',
    loss='mse',
    metrics=['mae'] )

## 1회 13-4번
# 컴파일된 모델을 실제 데이터로 학습시키세요.
# - 학습에 사용될 입력 데이터와정답은 X_train_scaled, y_train 입니다.
# - 전체 학습 데이터를 최대 100번 반복 학습합니다.
# - 한 번에 32개씩 데이터를 묶어서 가중치를 업데이트 합니다.
# - 과적합 모니터링 용으로 매 epoch마다 검증 데이터로 성능을 평가합니다.
# - EarlyStopping 콜백을 적용합니다.
# - 학습 진행 상황을 출력하지 않습니다.
# - 학습 결과는 history 변수에 저장하세요.
history = model.fit(
    X_train_scaled,
    y_train,
    epochs=100,
    batch_size=32,
    validation_data=(X_valid_scaled, y_valid),
    callbacks=[estop],
    verbose=0 )

print('딥러닝 모델 학습 완료')

## 1회 14-1번
# 학습 Loss와 검증 Loss를 하나의 그래프로 시각화하세요.
# - title은 'Model Loss'라고 합니다.
# - xlabel은 'Epoch', ylable은 'Loss'로 설정하세요.
plt.plot(history.history['loss'], label='loss')
plt.plot(history.history['val_loss'], label='val_loss')
plt.title('Model Loss')
plt.xlabel('Epoch')
plt.ylabel('Loss')
plt.legend()
plt.show()

## 1회 14-2번
# 가장 낮은 검증 Loss와 해당 epoch를 출력하세요.
val_loss_list = history.history['val_loss']
best_val_loss = min(val_loss_list)
best_epoch = val_loss_list.index(best_val_loss) + 1

print('최저 검증 Loss:', round(best_val_loss, 4))
print('최저 검증 Loss epoch:', best_epoch)

## 1회 14-3번
# 딥러닝 모델의 검증 MAE를 평가하세요.
dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)
print('검증 Loss:', round(dl_loss, 4))
print('검증 MAE:', round(dl_mae, 4))

## 2회 1번
# 당뇨 진단 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.
# 
# 조건은 다음과 같습니다.
# 
# - pandas는 pd로 불러오세요.
# - numpy는 np로 불러오세요.
# - matplotlib.pyplot은 plt로 불러오세요.
# - seaborn은 sns로 불러오세요.
# - 경고 메시지는 출력되지 않도록 설정하세요.
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import warnings
warnings.filterwarnings('ignore')

## 2회 2번
# diabetes.csv 파일을 불러와 diabetes_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.
# 
# 조건은 다음과 같습니다.
# 
# - pd.read_csv()를 사용하세요.
# - 데이터프레임 변수명은 diabetes_df로 지정하세요.
# - 데이터의 크기를 출력하세요.
# - 컬럼별 결측치 개수를 출력하세요.
# - outcome 컬럼의 클래스별 개수를 출력하세요.
diabetes_df = pd.read_csv('diabetes.csv')
print('데이터 크기:', diabetes_df.shape)
display(diabetes_df.head(4))

print('\n결측치 개수')
print(diabetes_df.isnull().sum())

print('\noutcome 분포')
print(diabetes_df['outcome'].value_counts())

## 2회 3-1번
# outcome별 glucose 분포를 박스플롯으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.boxplot()을 사용하세요.
# - x축은 outcome, y축은 glucose로 설정하세요.
# - 그래프 제목은 '당뇨 진단 여부에 따른 혈당 분포'로 설정하세요.
sns.boxplot(data=diabetes_df, x='outcome', y='glucose')
plt.title('당뇨 진단 여부에 따른 혈당 분포')
plt.show()

## 2회 3-2번
# outcome별 glucose 중앙값을 계산하고, 어느 그룹의 중앙값이 더 높은지 확인하세요.
glucose_median = diabetes_df.groupby('outcome')['glucose'].median()
print(glucose_median)

## 2회 3-3번
# 박스플롯만으로 확인하기 어려운 정보를 고르세요.
# 다음 중 박스플롯만으로 확인하기 어려운 정보는 무엇인가요?
# 데이터의 정확한 평균값

## 2회 4-1번
# outcome별 bmi 분포를 히스토그램으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.histplot()을 사용하세요.
# - x축은 bmi로 설정하세요.
# - hue='outcome'을 사용하세요.
# - kde=True를 설정하세요.
# - 그래프 제목은 '당뇨 진단 여부에 따른 BMI 분포'로 설정하세요.
sns.histplot(data=diabetes_df, x='bmi', hue='outcome', kde=True)
plt.title('당뇨 진단 여부에 따른 BMI 분포')
plt.show()

## 2회 4-2번
# outcome별 BMI 평균과 중앙값을 계산하세요.
bmi_stat = diabetes_df.groupby('outcome')['bmi'].agg(['mean', 'median'])
print(bmi_stat)

## 2회 5번
# insulin 컬럼의 결측치를 중앙값으로 처리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 결측치 처리 전 insulin 컬럼의 결측치 개수를 출력하세요.
# - insulin 컬럼의 중앙값을 계산하세요.
# - insulin 컬럼의 결측치를 중앙값으로 대체하세요.
# - 결측치 처리 후 전체 결측치 개수를 출력하세요.
print('처리 전 insulin 결측치:', diabetes_df['insulin'].isnull().sum())

insulin_median = diabetes_df['insulin'].median()
print('insulin 중앙값:', insulin_median)

diabetes_df['insulin'] = diabetes_df['insulin'].fillna(insulin_median)
print('처리 후 전체 결측치 수:', diabetes_df.isnull().sum().sum())

## 2회 6-1번
# 상관계수 행렬을 계산하고 Heatmap으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - diabetes_df.corr()를 사용하세요.
# - sns.heatmap()을 사용하세요.
# - annot=True를 설정하세요.
# - 소수점 둘째 자리까지 표시하세요.
corr = diabetes_df.corr()
plt.figure(figsize=(10, 8))
sns.heatmap(corr, annot=True, fmt='.2f', cmap='coolwarm')
plt.title('상관계수 Heatmap')
plt.show()

## 2회 6-2번
# outcome과 가장 상관계수가 높은 변수를 찾으세요.
target_corr = corr['outcome'].drop('outcome').sort_values(ascending=False)
print(target_corr)

## 2회 7번
# outcome 컬럼을 타깃 변수로 사용하여 피처와 레이블을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.
# 
# 조건은 다음과 같습니다.
# 
# - outcome 컬럼은 y로 저장하세요.
# - 나머지 컬럼은 X로 저장하세요.
# - train_test_split()을 사용하세요.
# - 검증 데이터 비율은 25%로 설정하세요.
# - random_state=42를 설정하세요.
# - 클래스 비율을 유지하기 위해 stratify=y를 사용하세요.
from sklearn.model_selection import train_test_split

X = diabetes_df.drop('outcome', axis=1)
y = diabetes_df['outcome']

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y )

print('학습 세트:', X_train.shape)
print('검증 세트:', X_valid.shape)

## 2회 8-1번
# StandardScaler를 올바르게 적용하세요.
# 
# 조건은 다음과 같습니다.
# 
# - StandardScaler를 import하세요.
# - ss 변수에 StandardScaler() 객체를 생성하세요.
# - 훈련 데이터 X_train에는 fit_transform()을 적용하세요.
# - 검증 데이터 X_valid에는 transform()을 적용하세요.
# - 스케일링 후 훈련 데이터의 전체 평균과 표준편차를 출력하세요.
from sklearn.preprocessing import StandardScaler

ss = StandardScaler()

X_train = ss.fit_transform(X_train)
X_valid = ss.transform(X_valid)

train_mean = round(X_train.mean(), 4)
train_std = round(X_train.std(), 4)

print('훈련 데이터 평균:', train_mean)
print('훈련 데이터 표준편차:', train_std)

## 2회 8-2번
# 스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.
max_value = round(np.max(X_valid))
print(max_value)

## 2회 9-1번
# LogisticRegression 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 모델은 model_lr 변수에 저장하세요.
# - max_iter=1000을 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train, y_train을 사용하세요.
from sklearn.linear_model import LogisticRegression

model_lr = LogisticRegression(max_iter=1000, random_state=42)
model_lr.fit(X_train, y_train)
print('LR 학습 완료')

## 2회 9-2번
# RandomForestClassifier 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - RandomForestClassifier를 임포트하세요.
# - 모델은 model_rf 변수에 저장하세요.
# - n_estimators=100을 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train, y_train을 사용하세요.
from sklearn.ensemble import RandomForestClassifier

model_rf = RandomForestClassifier(n_estimators=100, random_state=42)
model_rf.fit(X_train, y_train)
print('RF 학습 완료')

## 2회 10-1번
# LogisticRegression과 RandomForestClassifier의 Accuracy를 계산하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 필요한 모듈을 임포트하세요.
# - accuracy_score를 사용하세요.
# - 검증 데이터 X_valid를 사용하여 예측하세요.
# - 두 모델의 Accuracy를 소수점 넷째 자리까지 출력하세요.
from sklearn.metrics import accuracy_score

y_pred_lr = model_lr.predict(X_valid)
y_pred_rf = model_rf.predict(X_valid)

lr_acc = accuracy_score(y_valid, y_pred_lr)
rf_acc = accuracy_score(y_valid, y_pred_rf)

print(f'LR Accuracy: {lr_acc:.4f}')
print(f'RF Accuracy: {rf_acc:.4f}')

## 2회 10-2번
# Accuracy 기준으로 더 우수한 모델을 출력하고, Accuracy만으로 평가할 때의 한계를 설명하세요.
# LogisticRegression이 더 높습니다. 클래스 불균형과 오류 유형을 Accuracy만으로 파악하기 어렵습니다.

## 2회 11-1번
# 특성 중요도를 DataFrame으로 정리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 변수명은 X의 컬럼명을 사용하세요.
# - 중요도는 model_rf.feature_importances_를 사용하세요.
# - 중요도 기준으로 내림차순 정렬하세요.
# - 상위 5개 변수를 출력하세요.
fi = pd.DataFrame({
    'feature': X.columns,
    'importance': model_rf.feature_importances_ })
fi = fi.sort_values('importance', ascending=False)
fi.head()

## 2회 11-2번
# 특성 중요도를 수평 막대그래프로 시각화하세요.
# - x는 importance, y는 features
# - 그래프의 제목은 'RandomForest 특성 중요도'라고 합니다.
sns.barplot(data=fi, x='importance', y='feature')
plt.title('RandomForest 특성 중요도')
plt.show()

## 2회 12-1번
# RandomForest 모델의 혼동 행렬을 계산하세요.
# 
# 조건은 다음과 같습니다.
# 
# - confusion_matrix를 사용하세요.
# - 실제값은 y_valid, 예측값은 y_pred_rf를 사용하세요.
# - 결과를 DataFrame으로 변환하세요.
# - 행은 실제값, 열은 예측값을 의미하도록 인덱스와 컬럼명을 지정하세요.
from sklearn.metrics import confusion_matrix

cm = confusion_matrix(y_valid, y_pred_rf)
cm_df = pd.DataFrame(
    cm,
    index=['실제 정상(0)', '실제 당뇨(1)'],
    columns=['예측 정상(0)', '예측 당뇨(1)'] )

cm_df

## 2회 12-2번
# 당뇨 클래스 기준 Precision, Recall, F1-score를 계산하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 당뇨 클래스 1을 기준으로 계산하세요.
# - precision_score, recall_score, f1_score를 사용하세요.
# - 각 지표는 소수점 넷째 자리까지 출력하세요.
from sklearn.metrics import precision_score, recall_score, f1_score

precision = precision_score(y_valid, y_pred_rf)
recall = recall_score(y_valid, y_pred_rf)
f1 = f1_score(y_valid, y_pred_rf)

precision = round(precision, 4)
recall = round(recall, 4)
f1 = round(f1, 4)

print('Precision:', precision)
print('Recall:', recall)
print('F1-score:', f1)

## 2회 13-1번
# 딥러닝 이진 분류 모델을 정의하고 학습 설정을 준비하세요.
# 
# 조건은 다음과 같습니다.
# 
# - Sequential 모델을 사용하세요.
# - 난수의 시드를 고정(42)하세요.
# - 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.
# - Dropout(0.3)을 추가하세요.
# - 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.
# - 출력층은 Dense(1, activation='sigmoid')로 구성하세요.
# - EarlyStopping을 사용하세요.
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping

tf.random.set_seed(42)

model = Sequential([
    Dense(64, activation='relu', input_shape=(X_train.shape[1],)),
    Dropout(0.3),
    Dense(32, activation='relu'),
    Dense(1, activation='sigmoid') ])

estop = EarlyStopping(
    monitor='val_loss',
    patience=14,
    restore_best_weights=True )

## 2회 13-2번
# 이진 분류 모델을 컴파일하고 학습시키세요.
# 
# 조건은 다음과 같습니다.
# - monitor='val_loss', patience=14, restore_best_weights=True로 설정하세요.
# - 손실 함수는 binary_crossentropy를 사용하세요.
# - 옵티마이저는 adam을 사용하세요.
# - 평가지표는 accuracy를 사용하세요.
# - 학습데이터와정답은 X_train, y_train 입니다.
# - 최대 50번 반복 학습하고, 32개 단위로 묶어 가중치를 업데이트 합니다.
# - 매 epoch마다 검증 성능을 평가합니다.
# - val_loss 기준 14 epoch 개선이 없으면 조기 종료, 최적 가중치를 복원합니다.
# - 학습 로그를 출력하지 않습니다.
model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy'] )

history = model.fit(
    X_train,
    y_train,
    epochs=50,
    batch_size=32,
    validation_data=(X_valid, y_valid),
    callbacks=[estop],
    verbose=0 )

print('딥러닝 모델 학습 완료')

## 2회 14-1번
# 학습 Accuracy와 검증 Accuracy를 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 학습 Accuracy와 검증 Accuracy를 하나의 그래프에 함께 표시하세요.
# - 범례는 각각 'train accuracy', 'validation accuracy'로 표시하세요.
# - 그래프 제목은 'Model Accuracy'로 설정하세요.
plt.plot(history.history['accuracy'], label='train accuracy')
plt.plot(history.history['val_accuracy'], label='validation accuracy')
plt.title('Model Accuracy')
plt.xlabel('Epoch')
plt.ylabel('Accuracy')
plt.legend()
plt.show()

## 2회 14-2번
# 최고 검증 Accuracy와 해당 epoch를 출력하세요.
val_acc_list = history.history['val_accuracy']
best_val_acc = max(val_acc_list)
best_epoch = val_acc_list.index(best_val_acc) + 1

print('최고 검증 Accuracy:', round(best_val_acc, 4))
print('최고 검증 Accuracy epoch:', best_epoch)

## 2회 14-3번
# 마지막 epoch 기준 학습 Accuracy와 검증 Accuracy의 차이를 계산하세요.
last_train_acc = history.history['accuracy'][-1]
last_val_acc = history.history['val_accuracy'][-1]

gap = last_train_acc - last_val_acc

print('마지막 학습 Accuracy:', round(last_train_acc, 4))
print('마지막 검증 Accuracy:', round(last_val_acc, 4))
print('Accuracy 차이:', round(gap, 4))

## 3회 1번
# 온라인 쇼핑몰 매출 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.
# 
# 조건은 다음과 같습니다.
# 
# - pandas는 pd로 불러오세요.
# - numpy는 np로 불러오세요.
# - matplotlib.pyplot은 plt로 불러오세요.
# - seaborn은 sns로 불러오세요.
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

## 3회 2-1번
# shopping.csv 파일을 불러와 shop_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.
# 
# 조건은 다음과 같습니다.
# 
# - pd.read_csv()를 사용하세요.
# - 데이터프레임 변수명은 shop_df로 지정하세요.
# - 데이터의 크기를 출력하세요.
# - 앞 4개 행을 출력하세요.
shop_df = pd.read_csv('shopping.csv')
print('데이터 크기:', shop_df.shape)
shop_df.head(4)

## 3회 2-2번
# 컬럼별 결측치 개수와 타깃 변수 revenue_krw의 기초 통계량을 출력하세요.
print('\n결측치 개수')
print(shop_df.isnull().sum())
print('\n매출 기초 통계량')
print(shop_df['revenue_krw'].describe())

## 3회 3-1번
# channel별 세션 수를 막대그래프로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.countplot()을 사용하세요.
# - x축은 channel로 설정하세요.
# - 그래프 제목은 '채널별 세션 수'로 설정하세요.
sns.countplot(data=shop_df, x='channel')
plt.title('채널별 세션 수')
plt.show()

## 3회 3-2번
# channel별 세션 수를 직접 계산하고, 가장 많이 유입된 채널을 출력하세요.
# - idxmax()를 이용해 가장 많이 유입된 채널을 구합니다.
channel_count = shop_df['channel'].value_counts()
print(channel_count)

top_channel = channel_count.idxmax()
print('가장 많이 유입된 채널:', top_channel)

## 3회 4-1번
# channel별 revenue_krw 분포를 박스플롯으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.boxplot()을 사용하세요.
# - x축은 channel, y축은 revenue_krw로 설정하세요.
# - 그래프 제목은 '채널별 매출 분포'로 설정하세요.
sns.boxplot(data=shop_df, x='channel', y='revenue_krw')
plt.title('채널별 매출 분포')
plt.show()

## 3회 4-2번
# channel별 매출 중앙값을 계산하고, 중앙값이 가장 높은 채널을 출력하세요.
channel_median = shop_df.groupby('channel')['revenue_krw'].median()
print(channel_median.sort_values(ascending=False))

top_revenue_channel = channel_median.idxmax()
print('매출 중앙값이 가장 높은 채널:', top_revenue_channel)

## 3회 5번
# 회원 등급에 따라 평균 매출이 어떻게 다른지 확인하려 합니다.
# 
# 조건은 다음과 같습니다.
# 
# - membership으로 그룹화하세요.
# - revenue_krw의 평균을 계산하세요.
# - 평균 매출 기준으로 내림차순 정렬하세요.
membership_mean = shop_df.groupby('membership')['revenue_krw'].mean()
membership_mean_sort = membership_mean.sort_values(ascending=False)
print(membership_mean_sort)

## 3회 6번
# session_time_min과 click_rate_pct 컬럼에 결측치가 존재합니다. 모델 학습을 위해 결측치를 처리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 결측치 처리 전 전체 결측치 개수를 출력하세요.
# - session_time_min의 결측치는 중앙값으로 대체하세요.
# - click_rate_pct의 결측치는 평균값으로 대체하세요.
# - 결측치 처리 후 전체 결측치 개수를 출력하세요.
# - 대체에 사용한 중앙값과 평균값을 출력하세요.
print('처리 전 결측치 개수')
print(shop_df.isnull().sum())

session_median = shop_df['session_time_min'].median()
click_mean = shop_df['click_rate_pct'].mean()

print('session_time_min 중앙값:', session_median)
print('click_rate_pct 평균값:', round(click_mean, 4))

shop_df['session_time_min'] = shop_df['session_time_min'].fillna(session_median)
shop_df['click_rate_pct'] = shop_df['click_rate_pct'].fillna(click_mean)

print('처리 후 전체 결측치 수:', shop_df.isnull().sum().sum())

## 3회 7번
# 머신러닝 모델이 범주형 변수를 학습할 수 있도록 원-핫 인코딩을 수행하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 인코딩 대상 컬럼은 channel, device, age_group, membership입니다.
# - pd.get_dummies()를 사용하세요.
# - drop_first=True를 설정하세요.
# - 결과는 shop_encoded 변수에 저장하세요.
# - 인코딩 후 데이터의 크기를 출력하세요.
shop_encoded = pd.get_dummies(
    shop_df,
    columns=['channel', 'device', 'age_group', 'membership'],
    drop_first=True )
print('인코딩 후 데이터 크기:', shop_encoded.shape)
shop_encoded.head()

## 3회 8번
# revenue_krw를 예측하기 위해 피처와 타깃을 분리하고, 훈련 데이터와 검증 데이터로 나누세요.
# 
# 조건은 다음과 같습니다.
# 
# - revenue_krw 컬럼은 타깃 변수 y로 저장하세요.
# - 나머지 컬럼은 피처 변수 X로 저장하세요.
# - train_test_split()을 사용하세요.
# - 검증 데이터 비율은 20%로 설정하세요.
# - random_state=42를 설정하세요.
# - 훈련 데이터와 검증 데이터의 크기를 출력하세요.
from sklearn.model_selection import train_test_split

X = shop_encoded.drop('revenue_krw', axis=1)
y = shop_encoded['revenue_krw']

X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42 )

print('학습 세트:', X_train.shape)
print('검증 세트:', X_valid.shape)

## 3회 9-1번
# StandardScaler를 올바르게 적용하세요.
# 
# 조건은 다음과 같습니다.
# 
# - StandardScaler를 import하세요.
# - ss 변수에 StandardScaler() 객체를 생성하세요.
# - 훈련 데이터에는 fit_transform()을 적용하세요.
# - 검증 데이터에는 transform()만 적용하세요.
# - 스케일링 후 훈련 데이터의 전체 평균과 표준편차를 출력하세요.
from sklearn.preprocessing import StandardScaler

ss = StandardScaler()

X_train_scaled = ss.fit_transform(X_train)
X_valid_scaled = ss.transform(X_valid)

X_train_scaled_mean = round(X_train_scaled.mean(), 4)
X_train_scaled_std = round(X_train_scaled.std(), 4)

print('훈련 데이터 평균:', X_train_scaled_mean)
print('훈련 데이터 표준편차:', X_train_scaled_std)

## 3회 9-2번
# 스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.
print(round(np.max(X_valid_scaled)))

## 3회 10-1번
# LinearRegression 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - LinearRegression을 사용하세요.
# - 모델은 model_lr 변수에 저장하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
from sklearn.linear_model import LinearRegression

model_lr = LinearRegression()
model_lr.fit(X_train_scaled, y_train)
print('LinearRegression 학습 완료')

## 3회 10-2번
# RandomForestRegressor 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - RandomForestRegressor를 사용하세요.
# - 모델은 model_rf 변수에 저장하세요.
# - n_estimators=100을 설정하세요.
# - max_depth=5를 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
from sklearn.ensemble import RandomForestRegressor

model_rf = RandomForestRegressor(
    n_estimators=100,
    max_depth=5,
    random_state=42 )

model_rf.fit(X_train_scaled, y_train)
print('RandomForestRegressor 학습 완료')

## 3회 11번
# 앞서 학습한 LinearRegression과 RandomForestRegressor의 성능을 비교하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 검증 데이터 X_valid_scaled, y_valid를 사용하세요.
# - mean_absolute_error와 r2_score를 사용하세요.
# - 두 모델의 MAE와 R² Score를 출력하세요.
from sklearn.metrics import mean_absolute_error, r2_score

y_pred_lr = model_lr.predict(X_valid_scaled)
y_pred_rf = model_rf.predict(X_valid_scaled)

lr_mae = mean_absolute_error(y_valid, y_pred_lr)
lr_r2 = r2_score(y_valid, y_pred_lr)

rf_mae = mean_absolute_error(y_valid, y_pred_rf)
rf_r2 = r2_score(y_valid, y_pred_rf)

print(f'LinearRegression MAE: {lr_mae:.2f}')
print(f'LinearRegression R² : {lr_r2:.4f}')
print(f'RandomForest MAE: {rf_mae:.2f}')
print(f'RandomForest R² : {rf_r2:.4f}')

## 3회 12-1번
# 특성 중요도 상위 5개를 DataFrame으로 정리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 변수명은 X의 컬럼명을 사용하세요.
# - 중요도는 model_rf.feature_importances_를 사용하세요.
# - 중요도 기준으로 내림차순 정렬하세요.
# - 상위 5개 변수를 출력하세요.
fi = pd.DataFrame({
    'feature': X.columns,
    'importance': model_rf.feature_importances_ })

fi_top5 = fi.sort_values('importance', ascending=False).head(5)
fi_top5

## 3회 12-2번
# 특성 중요도 상위 5개를 수평 막대그래프로 시각화하세요.
# - x는 impotance, y는 feature로 지정합니다.
# - palette는 'viridis'로 적용하세요.
sns.barplot(data=fi_top5, x='importance', y='feature', palette='viridis')
plt.title('특성 중요도 Top 5')
plt.show()

## 3회 13번
# TensorFlow Keras를 사용하여 세션 매출을 예측하는 딥러닝 회귀 모델을 구성하세요.
# 
# 조건은 다음과 같습니다.
# 
# - Sequential 모델을 사용하세요.
# - 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.
# - Dropout(0.2)를 추가하세요.
# - 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.
# - 출력층은 Dense(1, activation='linear')로 구성하세요.
# - 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.
# - EarlyStopping을 사용하세요.
# - monitor='val_loss', patience=10, restore_best_weights=True로 설정하세요.
# - 손실 함수는 mse, 평가지표는 mae를 사용하세요.
# - 학습 결과는 history 변수에 저장하세요.
#     - epoch = 100
#     - batch_size = 32
#     - validation_data=(X_valid_scaled, y_valid)
#     - callback=[estop]
#     - verbose=0
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping

tf.random.set_seed(42)

model = Sequential([
    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),
    Dropout(0.2),
    Dense(32, activation='relu'),
    Dense(1, activation='linear') ])

estop = EarlyStopping(
    monitor='val_loss',
    patience=10,
    restore_best_weights=True )

model.compile(
    optimizer='adam',
    loss='mse',
    metrics=['mae'] )

history = model.fit(
    X_train_scaled,
    y_train,
    epochs=100,
    batch_size=32,
    validation_data=(X_valid_scaled, y_valid),
    callbacks=[estop],
    verbose=0 )

print('딥러닝 모델 학습 완료')

## 3회 14-1번
# 학습 Loss와 검증 Loss를 하나의 그래프로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - history.history['loss']를 사용하세요.
# - history.history['val_loss']를 사용하세요.
# - 범례는 각각 'train loss', 'validation loss'로 표시하세요.
# - 그래프 제목은 'Model Loss'로 설정하세요.
plt.plot(history.history['loss'], label='train')
plt.plot(history.history['val_loss'], label='val')
plt.title('Model Loss')
plt.xlabel('Epoch')
plt.ylabel('Loss')
plt.legend()
plt.show()

## 3회 14-2번
# 가장 낮은 검증 Loss와 해당 epoch를 출력하세요.
val_loss_list = history.history['val_loss']
best_val_loss = min(val_loss_list)
best_epoch = val_loss_list.index(best_val_loss) + 1

print('최저 검증 Loss:', round(best_val_loss, 4))
print('최저 검증 Loss epoch:', best_epoch)

## 3회 14-3번
# 딥러닝 모델의 검증 MAE를 평가하세요.
dl_loss, dl_mae = model.evaluate(X_valid_scaled, y_valid, verbose=0)

print('검증 Loss:', round(dl_loss, 4))
print('검증 MAE:', round(dl_mae, 4))

## 4회 1번
# 신용카드 연체 예측 문제를 해결하기 위해 필요한 라이브러리를 불러오세요.
# 
# 조건은 다음과 같습니다.
# 
# - pandas는 pd로 불러오세요.
# - numpy는 np로 불러오세요.
# - matplotlib.pyplot은 plt로 불러오세요.
# - seaborn은 sns로 불러오세요.
# - 경고 메시지는 출력되지 않도록 설정하세요.
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import warnings
warnings.filterwarnings('ignore')

## 4회 2번
# credit.csv 파일을 불러와 credit_df 변수에 저장하고, 데이터의 기본 구조를 확인하세요.
# 
# 조건은 다음과 같습니다.
# 
# - pd.read_csv()를 사용하세요.
# - 데이터프레임 변수명은 credit_df로 지정하세요.
# - 데이터의 크기를 출력하세요.
# - 앞 5개 행을 출력하세요.
# - 컬럼별 결측치 개수를 출력하세요.
# - 타깃 변수 default의 클래스별 개수와 비율을 출력하세요.
credit_df = pd.read_csv('credit.csv')

print('데이터 크기:', credit_df.shape)
display(credit_df.head())

print('\n결측치 개수')
print(credit_df.isnull().sum())

print('\ndefault 클래스 개수')
print(credit_df['default'].value_counts())

print('\ndefault 클래스 비율')
print(credit_df['default'].value_counts(normalize=True).round(3))

## 4회 3-1번
# default별 utilization_pct 분포를 바이올린 플롯으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.violinplot()을 사용하세요.
# - x축은 default, y축은 utilization_pct로 설정하세요.
# - 그래프 제목은 '연체 여부에 따른 신용 한도 사용률 분포'로 설정하세요.
sns.violinplot(data=credit_df, x='default', y='utilization_pct')
plt.title('연체 여부에 따른 신용 한도 사용률 분포')
plt.show()

## 4회 3-2번
# default별 신용 한도 사용률 중앙값을 계산하세요.
util_median = credit_df.groupby('default')['utilization_pct'].median()
print(util_median)

## 4회 4-1번
# default별 income_man 분포를 박스플롯으로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - sns.boxplot()을 사용하세요.
# - x축은 default, y축은 income_man으로 설정하세요.
# - 그래프 제목은 '연체 여부에 따른 연 소득 분포'로 설정하세요.
sns.boxplot(data=credit_df, x='default', y='income_man')
plt.title('연체 여부에 따른 연 소득 분포')
plt.show()

## 4회 4-2번
# default별 연 소득 평균과 중앙값을 계산하고 해석하세요.
income_stat = credit_df.groupby('default')['income_man'].agg(['mean', 'median'])
print(income_stat)

## 4회 5번
# income_man과 education_level 컬럼에 결측치가 존재합니다. 모델 학습을 위해 결측치를 처리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 결측치 처리 전 컬럼별 결측치 개수를 출력하세요.
# - income_man의 결측치는 중앙값으로 대체하세요.
# - education_level의 결측치는 최빈값으로 대체하세요.
# - 결측치 처리 후 전체 결측치 개수를 출력하세요.
# - 대체에 사용한 중앙값과 최빈값을 출력하세요.
print('처리 전 결측치 개수')
print(credit_df.isnull().sum())

income_median = credit_df['income_man'].median()
education_mode = credit_df['education_level'].mode()[0]

print('income_man 중앙값:', income_median)
print('education_level 최빈값:', education_mode)

credit_df['income_man'] = credit_df['income_man'].fillna(income_median)
credit_df['education_level'] = credit_df['education_level'].fillna(education_mode)

print('\n처리 후 전체 결측치 수:', credit_df.isnull().sum().sum())

## 4회 6번
# 머신러닝 모델이 범주형 변수를 학습할 수 있도록 원-핫 인코딩을 수행하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 인코딩 대상 컬럼은 education_level, marital_status입니다.
# - pd.get_dummies()를 사용하세요.
# - drop_first=True를 설정하세요.
# - 결과는 credit_encoded 변수에 저장하세요.
credit_encoded = pd.get_dummies(
    credit_df,
    columns=['education_level', 'marital_status'],
    drop_first=True )

print('인코딩 후 데이터 크기:', credit_encoded.shape)
print(credit_encoded.columns)

## 4회 7-1번
# 피처와 타깃을 분리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - default 컬럼은 타깃 변수 y로 저장하세요.
# - 나머지 컬럼은 피처 변수 X로 저장하세요.
from sklearn.model_selection import train_test_split

X = credit_encoded.drop('default', axis=1)
y = credit_encoded['default']

## 4회 7-2번
# 학습용과 검증용 데이터를 나누세요.
# 
# 조건은 다음과 같습니다.
# 
# - train_test_split()을 사용하세요.
# - 검증 데이터 비율은 20%로 설정하세요.
# - random_state=42를 설정하세요.
# - 클래스 비율을 유지하세요.
X_train, X_valid, y_train, y_valid = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y)

print('학습 세트:', X_train.shape)
print('검증 세트:', X_valid.shape)

## 4회 7-3번
# 검증 데이터(y_valid)의 클래스별 비율을 출력하세요.
# 
# 조건은 다음과 같습니다.
# - 전체 합이 1이 되도록 비율로 변환하세요.
# - 소숫점 셋째 자리까지 반올림하여 출력하세요.
print('\n검증 데이터 클래스 비율')
print(y_valid.value_counts(normalize=True).round(3))

## 4회 8-1번
# 각 특성을 평균 0, 표준편차 1로 변환하세요.
# 
# 조건은 다음과 같습니다.
# 
# - StandardScaler를 import하세요.
# - ss 변수에 StandardScaler() 객체를 생성하세요.
# - 훈련 데이터에는 fit_transform()을 적용하세요.
# - 검증 데이터에는 transform()만 적용하세요.
# - 결과는 각각 X_train_scaled, X_valid_scaled에 저장하세요.
from sklearn.preprocessing import StandardScaler

ss = StandardScaler()

X_train_scaled = ss.fit_transform(X_train)
X_valid_scaled = ss.transform(X_valid)

print('훈련 데이터 평균:', round(X_train_scaled.mean(), 4))
print('훈련 데이터 표준편차:', round(X_train_scaled.std(), 4))

## 4회 8-2번
# 스케일링된 검증 데이터의 전체 최댓값을 반올림하여 출력하세요.
print(round(np.max(X_valid_scaled)))

## 4회 9-1번
# DecisionTreeClassifier 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - DecisionTreeClassifier를 사용하세요.
# - 모델은 model_dt 변수에 저장하세요.
# - max_depth=5를 설정하세요.
# - min_samples_split=3을 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
from sklearn.tree import DecisionTreeClassifier

model_dt = DecisionTreeClassifier(
    max_depth=5,
    min_samples_split=3,
    random_state=42 )

model_dt.fit(X_train_scaled, y_train)
print('DecisionTreeClassifier 학습 완료')

## 4회 9-2번
# RandomForestClassifier 모델을 학습하세요.
# 
# 조건은 다음과 같습니다.
# 
# - RandomForestClassifier를 사용하세요.
# - 모델은 model_rf 변수에 저장하세요.
# - n_estimators=100을 설정하세요.
# - max_depth=5를 설정하세요.
# - random_state=42를 설정하세요.
# - 학습 데이터는 X_train_scaled, y_train을 사용하세요.
from sklearn.ensemble import RandomForestClassifier

model_rf = RandomForestClassifier(
    n_estimators=100,
    max_depth=5,
    random_state=42 )

model_rf.fit(X_train_scaled, y_train)
print('RandomForestClassifier 학습 완료')

## 4회 10-1번
# 모델의 예측 결과를 변수에 저장하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 검증 데이터 X_valid_scaled를 사용하세요.
# - X_valid_scaled의 예측 결과를 각각 y_pred_dt, y_pred_rf에 저장하세요.
y_pred_dt = model_dt.predict(X_valid_scaled)
y_pred_rf = model_rf.predict(X_valid_scaled)

models = {
    'DecisionTree': y_pred_dt,
    'RandomForest': y_pred_rf }

## 4회 10-2번
# 두 모델의 Accuracy, Precision, Recall, F1-score를 출력하세요.
# - 관련된 모듈을 임포트하세요.
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

for name, pred in models.items():
    acc = accuracy_score(y_valid, pred)
    precision = precision_score(y_valid, pred)
    recall = recall_score(y_valid, pred)
    f1 = f1_score(y_valid, pred)

    print(name)
    print('Accuracy:', round(acc, 4))
    print('Precision:', round(precision, 4))
    print('Recall:', round(recall, 4))
    print('F1-score:', round(f1, 4))
    print()

## 4회 10-3번
# 연체 고객 탐지를 더 중시한다면 어떤 알고리즘이 더 적절한가요?
# DecisionTree

## 4회 11-1번
# 특성 중요도 상위 6개를 DataFrame으로 정리하세요.
# 
# 조건은 다음과 같습니다.
# 
# - 변수명은 X의 컬럼명을 사용하세요.
# - 중요도는 model_rf.feature_importances_를 사용하세요.
# - 중요도 기준으로 내림차순 정렬하세요.
# - 상위 6개 변수만 출력하세요.
fi = pd.DataFrame({
    'feature': X.columns,
    'importance': model_rf.feature_importances_ })

fi_top6 = fi.sort_values('importance', ascending=False).head(6)
fi_top6

## 4회 11-2번
# 특성 중요도 상위 6개를 수평 막대그래프로 시각화하세요.
sns.barplot(data=fi_top6, x='importance', y='feature')
plt.title('RandomForest 특성 중요도 Top 6')
plt.show()

## 4회 12-1번
# RandomForest 모델의 혼동 행렬을 계산하세요.
# 
# 조건은 다음과 같습니다.
# 
# - confusion_matrix를 사용하세요.
# - 실제값은 y_valid, 예측값은 y_pred_rf를 사용하세요.
# - 결과를 DataFrame으로 변환하세요.
# - 행은 실제값, 열은 예측값을 의미하도록 인덱스와 컬럼명을 지정하세요.
#     - 인덱스: 실제 정상(0), 실제 연체(1)
#     - 컬럼명: 예측 정상(0), 예측 연체(1)
from sklearn.metrics import confusion_matrix

cm = confusion_matrix(y_valid, y_pred_rf)

cm_df = pd.DataFrame(
    cm,
    index=['실제 정상(0)', '실제 연체(1)'],
    columns=['예측 정상(0)', '예측 연체(1)'] )

cm_df

## 4회 12-2번
# RandomForest 혼동 행렬을 Heatmap으로 시각화하세요.
sns.heatmap( cm_df, annot=True, fmt='d', cmap='Blues' )
plt.xlabel('예측')
plt.ylabel('실제')
plt.title('RandomForest 혼동 행렬')
plt.show()

## 4회 13번
# TensorFlow Keras를 사용하여 신용카드 연체 여부를 예측하는 딥러닝 이진 분류 모델을 구성하세요.
# 
# 조건은 다음과 같습니다.
# 
# - Sequential 모델을 사용하세요.
# - 첫 번째 은닉층은 Dense(64, activation='relu')로 구성하세요.
# - Dropout(0.3)을 추가하세요.
# - 두 번째 은닉층은 Dense(32, activation='relu')로 구성하세요.
# - 출력층은 Dense(1, activation='sigmoid')로 구성하세요.
# - 입력 특성 수는 X_train_scaled.shape[1]을 사용하세요.
# - EarlyStopping을 사용하세요.
# - monitor='val_loss', patience=14, restore_best_weights=True로 설정하세요.
# - 손실 함수는 binary_crossentropy를 사용하세요.
# - 옵티마이저는 adam을 사용하세요.
# - 평가지표는 accuracy를 사용하세요.
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping

tf.random.set_seed(42)

model = Sequential([
    Dense(64, activation='relu', input_shape=(X_train_scaled.shape[1],)),
    Dropout(0.3),
    Dense(32, activation='relu'),
    Dense(1, activation='sigmoid') ])

estop = EarlyStopping(
    monitor='val_loss',
    patience=14,
    restore_best_weights=True )

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy'] )

history = model.fit(
    X_train_scaled,
    y_train,
    epochs=50,
    batch_size=32,
    validation_data=(X_valid_scaled, y_valid),
    callbacks=[estop],
    verbose=0 )

print('딥러닝 모델 학습 완료')

## 4회 14-1번
# 학습 Accuracy와 검증 Accuracy를 하나의 그래프로 시각화하세요.
# 
# 조건은 다음과 같습니다.
# 
# - history.history['accuracy']를 사용하세요.
# - history.history['val_accuracy']를 사용하세요.
# - 범례는 각각 'train accuracy', 'validation accuracy'로 표시하세요.
# - 그래프 제목은 'Model Accuracy'로 설정하세요.
plt.plot(history.history['accuracy'], label='train accuracy')
plt.plot(history.history['val_accuracy'], label='validation accuracy')
plt.title('Model Accuracy')
plt.xlabel('Epoch')
plt.ylabel('Accuracy')
plt.legend()
plt.show()

## 4회 14-2번
# 최고 검증 Accuracy와 해당 epoch를 출력하세요.
val_acc_list = history.history['val_accuracy']

best_val_acc = max(val_acc_list)
best_epoch = val_acc_list.index(best_val_acc) + 1

print('최고 검증 Accuracy:', round(best_val_acc, 4))
print('최고 검증 Accuracy epoch:', best_epoch)

## 4회 14-3번
# 딥러닝 모델의 검증 성능을 평가하세요.
dl_loss, dl_acc = model.evaluate(X_valid_scaled, y_valid, verbose=0)

print('검증 Loss:', round(dl_loss, 4))
print('검증 Accuracy:', round(dl_acc, 4))
