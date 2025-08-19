import { useState } from 'react';
import './ShoppingCart.css';

const products = [
	{ id: 1, name: '사과', price: 1000 },
	{ id: 2, name: '바나나', price: 1500 },
	{ id: 3, name: '오렌지', price: 2000 },
];

// 기능:
//   상품 목록에서 "추가" 버튼 클릭 시 장바구니에 상품 추가.
//   장바구니에서 상품 수량 증가/감소 버튼 제공.
//   수량이 0이 되면 장바구니에서 해당 상품 제거.
//   장바구니가 비어 있으면 "장바구니가 비어 있습니다" 메시지 표시.

function ShoppingCartTest() {
	const [cart, setCart] = useState([]);

	// 상품 추가 함수
	const handleAddProduct = (product) => {
		setCart(prevCart => {
			// 기존 장바구니에서 같은 상품이 있는지 찾기
			const existingItemIndex = prevCart.findIndex(item => item.id === product.id);
			
			if (existingItemIndex === -1) {
				// 상품이 없으면 새로 추가
				return [...prevCart, { ...product, count: 1 }];
			} else {
				// 상품이 있으면 수량만 증가
				const updatedCart = [...prevCart];
				updatedCart[existingItemIndex] = {
					...updatedCart[existingItemIndex],
					count: updatedCart[existingItemIndex].count + 1
				};
				return updatedCart;
			}
		});
	};

	// 수량 증가 함수
	const handleIncreaseQuantity = (productId) => {
		setCart(prevCart => 
			prevCart.map(item => 
				item.id === productId 
					? { ...item, count: item.count + 1 }
					: item
			)
		);
	};

	// 수량 감소 함수 (0이 되면 삭제)
	const handleDecreaseQuantity = (productId) => {
		setCart(prevCart => {
			const updatedCart = prevCart.map(item => 
				item.id === productId 
					? { ...item, count: item.count - 1 }
					: item
			);
			// 수량이 0 이하인 상품 제거
			return updatedCart.filter(item => item.count > 0);
		});
	};

	// 총액 계산 함수
	const calculateTotal = () => {
		return cart.reduce((total, item) => total + (item.price * item.count), 0);
	};

	return (
		<div className="shopping-cart">
			<h1>쇼핑</h1>
			<div className="product-list">
				<h2>상품 목록</h2>
				<ul>
					{products.map((product) => (
						<li key={product.id}>
							{`${product.name} - ${product.price}원`}
							<button onClick={() => handleAddProduct(product)}>추가</button>
						</li>
					))}
				</ul>
			</div>
			<div className="cart">
				<h2>장바구니</h2>

				{/* 빈 경우 */}
				{cart.length === 0 && <p>장바구니가 비어 있습니다.</p>}

				{/* 값이 있는 경우 */}
				{cart.length > 0 && (
					<ul>
						{cart.map((item) => (
							<li key={item.id}>
								{`${item.name} - ${item.price}원 x ${item.count}개`}
								<button onClick={() => handleIncreaseQuantity(item.id)}>+</button>
								<button onClick={() => handleDecreaseQuantity(item.id)}>-</button>
							</li>
						))}
					</ul>
				)}

				<p className="total">총액: {calculateTotal().toLocaleString()}원</p>
			</div>
		</div>
	);
}

export default ShoppingCartTest;
